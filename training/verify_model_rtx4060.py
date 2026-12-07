import os
import time
import torch
from transformers import AutoModelForImageTextToText, BitsAndBytesConfig
from peft import LoraConfig, get_peft_model, prepare_model_for_kbit_training

os.environ["HF_HUB_DISABLE_SYMLINKS_WARNING"] = "1"
MODEL_ID = "Qwen/Qwen3.5-4B"

def mb(b): return b / (1024 ** 2)

bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_use_double_quant=True,
    bnb_4bit_compute_dtype=torch.bfloat16,
)
model = AutoModelForImageTextToText.from_pretrained(
    MODEL_ID,
    quantization_config=bnb_config,
    device_map="auto",
    dtype=torch.bfloat16,
    use_kernels=False,
)
model = prepare_model_for_kbit_training(
    model,
    use_gradient_checkpointing=True,
    gradient_checkpointing_kwargs={"use_reentrant": False},
)
lora_cfg = LoraConfig(
    r=16, lora_alpha=32, lora_dropout=0.05, bias="none", task_type="CAUSAL_LM",
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj", "gate_proj", "up_proj", "down_proj"],
)
model = get_peft_model(model, lora_cfg)
model.train()

for sl in (1536, 2048):
    torch.cuda.empty_cache()
    torch.cuda.reset_peak_memory_stats()
    ids = torch.randint(100, 10000, (1, sl), device="cuda")
    mask = torch.ones_like(ids)
    t0 = time.time()
    print(f"Starting seq_len={sl} forward...", flush=True)
    out = model.base_model.model.model.language_model(input_ids=ids, attention_mask=mask, use_cache=False)
    print(f"  forward done in {time.time()-t0:.1f}s | vram={mb(torch.cuda.memory_allocated()):.1f} MiB", flush=True)
    hidden = out.last_hidden_state[:, :-1, :]
    targets = ids[:, 1:]
    h_leaf = hidden.detach().requires_grad_(True)
    chunk = 512
    n_chunks = (h_leaf.shape[1] + chunk - 1) // chunk
    loss_sum = 0.0
    for s in range(0, h_leaf.shape[1], chunk):
        logits = model.base_model.model.lm_head(h_leaf[:, s:s+chunk, :])
        c_loss = torch.nn.functional.cross_entropy(logits.reshape(-1, logits.size(-1)).float(), targets[:, s:s+chunk].reshape(-1)) / n_chunks
        c_loss.backward()
        loss_sum += c_loss.item()
    print(f"  lm_head chunked backward done in {time.time()-t0:.1f}s | vram={mb(torch.cuda.max_memory_allocated()):.1f} MiB", flush=True)
    hidden.backward(h_leaf.grad)
    model.zero_grad(set_to_none=True)
    print(f"seq_len={sl} FULL DONE in {time.time()-t0:.1f}s | loss={loss_sum:.4f} | peak_alloc={mb(torch.cuda.max_memory_allocated()):.1f} MiB | peak_res={mb(torch.cuda.max_memory_reserved()):.1f} MiB", flush=True)
