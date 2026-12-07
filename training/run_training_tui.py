import os
import re
import sys
import json
import time
import math
import random
import logging
import warnings
import argparse
import subprocess
from pathlib import Path
from datetime import datetime, timedelta
from collections import defaultdict

# 1. Całkowite wyciszenie szumu bibliotek przed importem torch/transformers
os.environ["TOKENIZERS_PARALLELISM"] = "false"
os.environ["TRANSFORMERS_NO_ADVISORY_WARNINGS"] = "1"
os.environ["HF_HUB_DISABLE_PROGRESS_BARS"] = "1"
os.environ["HF_HUB_DISABLE_SYMLINKS_WARNING"] = "1"
os.environ["DISABLE_TQDM"] = "1"
os.environ["BITSANDBYTES_NOWELCOME"] = "1"

warnings.filterwarnings("ignore")
logging.getLogger().setLevel(logging.ERROR)
for logger_name in ["transformers", "datasets", "peft", "trl", "accelerate", "bitsandbytes", "huggingface_hub"]:
    logging.getLogger(logger_name).setLevel(logging.ERROR)

if sys.platform == "win32":
    os.system("")
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass
    import msvcrt
else:
    msvcrt = None

import torch
import torch.nn.functional as F
import jsonschema
from transformers import AutoTokenizer, AutoModelForImageTextToText, BitsAndBytesConfig
from transformers.utils import logging as hf_logging
from peft import LoraConfig, PeftModel, get_peft_model, prepare_model_for_kbit_training

hf_logging.set_verbosity_error()
hf_logging.disable_progress_bar()

# Akceleracja TF32 na RTX 4060 (Ada Lovelace)
torch.backends.cuda.matmul.allow_tf32 = True
torch.backends.cudnn.allow_tf32 = True

try:
    import bitsandbytes as bnb
    HAS_BNB_OPTIM = True
except Exception:
    HAS_BNB_OPTIM = False

try:
    from rich.console import Console, Group
    from rich.live import Live
    from rich.panel import Panel
    from rich.table import Table
    from rich.progress import Progress, BarColumn, TextColumn, SpinnerColumn, TimeElapsedColumn
    from rich.text import Text
    from rich import box
    HAS_RICH = True
except ImportError:
    HAS_RICH = False

# --- ŚCIEŻKI I HIPERPARAMETRY POD RTX 4060 (8 GB VRAM) ---
ROOT_DIR = Path(__file__).resolve().parent.parent
SFT_RAW_PATH = ROOT_DIR / "training" / "output" / "sft_train.jsonl"
DPO_RAW_PATH = ROOT_DIR / "training" / "output" / "dpo_train.jsonl"
RUNTIME_SYSTEM_PATH = ROOT_DIR / "system" / "system_prompt_runtime.md"
CARDS_SCHEMA_PATH = ROOT_DIR / "system" / "schemas" / "discovery_cards.schema.json"
ARTIFACTS_DIR = ROOT_DIR / "artifacts_qwen35"
SFT_LORA_DIR = ARTIFACTS_DIR / "sft_lora"
FINAL_LORA_DIR = ARTIFACTS_DIR / "final_dpo_lora"
INTERRUPTED_DIR = ARTIFACTS_DIR / "interrupted_checkpoint"

MODEL_ID = "Qwen/Qwen3.5-4B"
MAX_SEQ_LEN = 1536
CHUNK_SIZE = 512

TARGET_SFT_WINDOWS = 1400
TARGET_DPO_PAIRS = 450

SFT_EPOCHS = 1
SFT_GRAD_ACCUM = 16
SFT_LR = 1e-4

DPO_EPOCHS = 1
DPO_GRAD_ACCUM = 8
DPO_LR = 5e-6
DPO_BETA = 0.1

# Bazowe estymacje czasowe dla RTX 4060 (sekundy) używane do stabilnego ETA zanim EMA zbierze próbki
BASE_STAGE_ESTIMATES_S = {
    1: 25.0,                        # Prep + tokenizer + ładowanie modelu
    2: TARGET_SFT_WINDOWS * 11.8,   # SFT (~16 520 s ≈ 4h 35m)
    3: TARGET_DPO_PAIRS * 18.2,     # DPO cache + trening (~8 190 s ≈ 2h 16m)
    4: 15.0,                        # Zapis LoRA
    5: 180.0,                       # 8 testów Eval + Git Push
}

SPINNER_FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"]


def fmt_time(seconds: float | None) -> str:
    if seconds is None or math.isnan(seconds) or math.isinf(seconds) or seconds < 0:
        return "--:--"
    s = int(round(seconds))
    h, rem = divmod(s, 3600)
    m, sec = divmod(rem, 60)
    return f"{h:02d}:{m:02d}:{sec:02d}" if h > 0 else f"{m:02d}:{sec:02d}"


def fmt_finish_clock(eta_seconds: float | None) -> str:
    if eta_seconds is None or math.isnan(eta_seconds) or math.isinf(eta_seconds) or eta_seconds < 0:
        return "--:--"
    dt = datetime.now() + timedelta(seconds=int(round(eta_seconds)))
    return dt.strftime("%H:%M")


def query_gpu_temp() -> str:
    try:
        out = subprocess.check_output(
            ["nvidia-smi", "--query-gpu=temperature.gpu", "--format=csv,noheader,nounits"],
            stderr=subprocess.DEVNULL,
            timeout=1.5,
        ).decode("utf-8", errors="ignore").strip()
        return f"{out.splitlines()[0].strip()}°C" if out else "N/A"
    except Exception:
        return "N/A"


class FrameTrainingTUI:
    def __init__(self, dry_run: bool = False, shutdown_on_finish: bool = False):
        self.start_ts = time.perf_counter()
        self.dry_run = dry_run
        self.shutdown_on_finish = shutdown_on_finish
        self.stage_idx = 1
        self.total_stages = 5
        self.stage_name = "Inicjalizacja"
        self.detail = "Start potoku..."
        self.task_type = "-"
        self.stage_pct = 0.0
        self.stage_eta: float | None = BASE_STAGE_ESTIMATES_S[1]
        self.speed_str = "-"
        self.step_str = "-/-"
        self.loss_val: float | None = None
        self.prev_loss: float | None = None
        self.lr_str = "-"
        self.gpu_name = torch.cuda.get_device_name(0) if torch.cuda.is_available() else "CPU"
        self.gpu_temp = "N/A"
        self._last_temp_ts = 0.0
        self._frame_i = 0

        self.stage_defs = [
            (1, "Przygotowanie SFT i modelu"),
            (2, "Trening SFT (QLoRA)"),
            (3, "Trening DPO (Preferencje)"),
            (4, "Zapis final_dpo_lora"),
            (5, "Testy Eval & Git Push"),
        ]
        self.stage_start_ts = {1: self.start_ts}
        self.stage_elapsed = {}
        self.stage_notes = {1: "w toku", 2: "1400 okien", 3: "450 par", 4: "LoRA", 5: "8 testów + dev"}

        if HAS_RICH:
            self.console = Console()
            self.stage_prog = Progress(
                SpinnerColumn("dots12", style="cyan"),
                TextColumn("[bold cyan]{task.description}"),
                BarColumn(bar_width=28, complete_style="cyan", finished_style="green"),
                TextColumn("[bold]{task.percentage:>5.1f}%"),
                TextColumn("• ETA [yellow]{task.fields[eta]}"),
                expand=False,
            )
            self.total_prog = Progress(
                SpinnerColumn("dots12", style="magenta"),
                TextColumn("[bold magenta]{task.description}"),
                BarColumn(bar_width=28, complete_style="magenta", finished_style="green"),
                TextColumn("[bold]{task.percentage:>5.1f}%"),
                TimeElapsedColumn(),
                TextColumn("• ETA [yellow]{task.fields[eta]}"),
                expand=False,
            )
            self.stage_tid = self.stage_prog.add_task("Etap   ", total=100.0, eta="--:--")
            self.total_tid = self.total_prog.add_task("Całość ", total=100.0, eta="--:--")
            self.live = Live(self._build_rich_view(), console=self.console, refresh_per_second=6, transient=False)
        else:
            self.live = None

    def poll_keys(self):
        """Nieblokujący odczyt klawisza [S] do przełączania auto-wyłączania PC w trakcie treningu."""
        if msvcrt is None:
            return
        while msvcrt.kbhit():
            ch = msvcrt.getwch()
            if ch in ("s", "S"):
                self.shutdown_on_finish = not self.shutdown_on_finish
                self.update()

    def start(self):
        if self.live:
            self.live.start()

    def stop(self):
        if self.live:
            self.live.stop()

    def set_stage_note(self, idx: int, note: str):
        self.stage_notes[idx] = note

    def _compute_total_pct_and_eta(self) -> tuple[float, float]:
        # Precyzyjne wagi czasowe 5 etapów: Prep 0.5%, SFT 64.5%, DPO 33.0%, Save 0.2%, Eval+Push 1.8%
        weights = [0.005, 0.645, 0.330, 0.002, 0.018]
        done_w = sum(weights[: self.stage_idx - 1])
        cur_w = weights[self.stage_idx - 1] * (self.stage_pct / 100.0)
        total_pct = min(100.0, (done_w + cur_w) * 100.0)

        scale = 0.01 if self.dry_run else 1.0
        cur_rem = self.stage_eta if self.stage_eta is not None else BASE_STAGE_ESTIMATES_S[self.stage_idx] * scale * max(0.0, 1.0 - self.stage_pct / 100.0)
        future_rem = sum(BASE_STAGE_ESTIMATES_S[s] * scale for s in range(self.stage_idx + 1, self.total_stages + 1))
        total_eta = max(0.0, cur_rem + future_rem)
        return total_pct, total_eta

    def _loss_display(self) -> str:
        if self.loss_val is None:
            return "-"
        if self.prev_loss is None:
            return f"{self.loss_val:.4f}"
        diff = self.loss_val - self.prev_loss
        if diff < -0.005:
            return f"[green]{self.loss_val:.4f} ↓[/green]"
        if diff > 0.005:
            return f"[yellow]{self.loss_val:.4f} ↑[/yellow]"
        return f"{self.loss_val:.4f} →"

    def _build_timeline_table(self) -> Table:
        spin = SPINNER_FRAMES[self._frame_i % len(SPINNER_FRAMES)]
        tbl = Table(box=box.SIMPLE_HEAD, show_header=True, header_style="bold dim", padding=(0, 1))
        tbl.add_column("Etap", style="bold white", no_wrap=True)
        tbl.add_column("Status", no_wrap=True)
        tbl.add_column("Czas / ETA", no_wrap=True)
        tbl.add_column("Zakres", style="dim", no_wrap=True)

        scale = 0.01 if self.dry_run else 1.0
        for idx, title in self.stage_defs:
            if idx < self.stage_idx or (idx == self.total_stages and self.stage_idx == self.total_stages and self.stage_pct >= 100.0):
                st = "[bold green]✓ Ukończono[/]"
                t_str = fmt_time(self.stage_elapsed.get(idx, 0.0))
            elif idx == self.stage_idx:
                st = f"[bold cyan]{spin} W trakcie ({self.stage_pct:.0f}%)[/]"
                el = time.perf_counter() - self.stage_start_ts.get(idx, self.start_ts)
                t_str = f"{fmt_time(el)} / ~{fmt_time(self.stage_eta)}"
            else:
                st = "[dim]○ Oczekuje[/]"
                t_str = f"~{fmt_time(BASE_STAGE_ESTIMATES_S[idx] * scale)}"
            tbl.add_row(f"{idx}. {title}", st, t_str, self.stage_notes.get(idx, ""))
        return tbl

    def _build_rich_view(self):
        self._frame_i += 1
        total_pct, total_eta = self._compute_total_pct_and_eta()

        stage_eta_txt = fmt_time(self.stage_eta)
        total_eta_txt = f"{fmt_time(total_eta)} (koniec ~{fmt_finish_clock(total_eta)})"

        self.stage_prog.update(self.stage_tid, completed=self.stage_pct, eta=stage_eta_txt)
        self.total_prog.update(self.total_tid, completed=total_pct, eta=total_eta_txt)

        vram_mb = torch.cuda.memory_allocated() / (1024 ** 2) if torch.cuda.is_available() else 0.0
        vram_peak = torch.cuda.max_memory_allocated() / (1024 ** 2) if torch.cuda.is_available() else 0.0

        now = time.perf_counter()
        if now - self._last_temp_ts > 5.0:
            self.gpu_temp = query_gpu_temp()
            self._last_temp_ts = now

        mode_tag = "DRY-RUN" if self.dry_run else "PEŁNY TRENING + EVAL + PUSH"
        header = Text.assemble(
            ("FRAME // QLoRA + Eval Pipeline", "bold white"),
            ("  |  ", "dim"),
            (MODEL_ID, "cyan"),
            ("  |  ", "dim"),
            (mode_tag, "green" if not self.dry_run else "yellow"),
            ("  |  ", "dim"),
            (f"{self.gpu_name} ({self.gpu_temp})", "bright_black"),
        )

        tele = Table(box=box.SIMPLE, show_header=False, padding=(0, 2))
        tele.add_column("K1", style="dim")
        tele.add_column("V1", style="bold white")
        tele.add_column("K2", style="dim")
        tele.add_column("V2", style="bold white")
        tele.add_row("Etap", f"[{self.stage_idx}/{self.total_stages}] {self.stage_name}", "Zadanie", f"[cyan]{self.task_type}[/cyan]")
        tele.add_row("Krok", f"{self.step_str} ({self.speed_str})", "Loss", self._loss_display())
        tele.add_row("LR", self.lr_str, "VRAM", f"{vram_mb:.0f} MB (szczyt: {vram_peak:.0f} / 8192 MB)")
        tele.add_row("Status", self.detail, "", "")

        shutdown_badge = (
            "[bold black on red] WŁĄCZONE (60s po końcu) [/]"
            if self.shutdown_on_finish
            else "[dim]WYŁĄCZONE (zostaw PC włączony)[/]"
        )
        footer = Text.from_markup(
            f"[bold cyan][S][/] Auto-wyłączanie PC: {shutdown_badge}   [dim]|[/]   [bold yellow][Ctrl+C][/] Zapisz pełny stan i przerwij"
        )

        return Group(
            Panel(header, border_style="bright_black", padding=(0, 1)),
            Panel(self._build_timeline_table(), title="Timeline", border_style="bright_black", padding=(0, 1)),
            tele,
            Panel(Group(self.stage_prog, self.total_prog), title="Postęp na żywo", border_style="cyan", padding=(0, 1)),
            Panel(footer, border_style="bright_black", padding=(0, 1)),
        )

    def update(
        self,
        stage_idx: int | None = None,
        stage_name: str | None = None,
        detail: str | None = None,
        task_type: str | None = None,
        stage_pct: float | None = None,
        stage_eta: float | None = None,
        speed_str: str | None = None,
        loss: float | None = None,
        lr: float | None = None,
        step_str: str | None = None,
    ):
        now = time.perf_counter()
        if stage_idx is not None and stage_idx != self.stage_idx:
            prev_idx = self.stage_idx
            self.stage_elapsed[prev_idx] = now - self.stage_start_ts.get(prev_idx, now)
            self.stage_idx = stage_idx
            self.stage_start_ts[stage_idx] = now
        if stage_name is not None:
            self.stage_name = stage_name
        if detail is not None:
            self.detail = detail
        if task_type is not None:
            self.task_type = task_type
        if stage_pct is not None:
            self.stage_pct = max(0.0, min(100.0, stage_pct))
        if stage_eta is not None:
            self.stage_eta = max(0.0, stage_eta)
        if speed_str is not None:
            self.speed_str = speed_str
        if loss is not None:
            if self.loss_val is not None:
                self.prev_loss = self.loss_val
            self.loss_val = loss
        if lr is not None:
            self.lr_str = f"{lr:.2e}"
        if step_str is not None:
            self.step_str = step_str

        if self.stage_idx == self.total_stages and self.stage_pct >= 100.0:
            self.stage_elapsed[self.stage_idx] = now - self.stage_start_ts.get(self.stage_idx, now)

        if self.live:
            self.live.update(self._build_rich_view(), refresh=True)
        else:
            _, total_eta = self._compute_total_pct_and_eta()
            sd = "SHUTDOWN:ON" if self.shutdown_on_finish else "SHUTDOWN:OFF"
            msg = (
                f"[{self.stage_idx}/5 {self.stage_pct:5.1f}%] {self.stage_name} | "
                f"Krok {self.step_str} | Etap ETA {fmt_time(self.stage_eta)} | Całość ETA {fmt_time(total_eta)} | {sd}"
            )
            sys.stdout.write("\r" + msg[:118].ljust(118))
            sys.stdout.flush()


def get_language_model(model):
    base = model.base_model.model if hasattr(model, "base_model") else model
    inner = getattr(base, "model", base)
    return getattr(inner, "language_model", inner)


def tokenize_chat_with_mask(tokenizer, messages, max_len: int):
    full_text = tokenizer.apply_chat_template(messages, tokenize=False, add_generation_prompt=False)
    full_ids = tokenizer(full_text, add_special_tokens=False)["input_ids"]
    if len(full_ids) > max_len:
        full_ids = full_ids[:max_len]

    labels = [-100] * len(full_ids)
    for idx, msg in enumerate(messages):
        if msg["role"] != "assistant":
            continue
        prefix_prompt = tokenizer.apply_chat_template(messages[:idx], tokenize=False, add_generation_prompt=True)
        with_reply = tokenizer.apply_chat_template(messages[: idx + 1], tokenize=False, add_generation_prompt=False)
        start = len(tokenizer(prefix_prompt, add_special_tokens=False)["input_ids"])
        end = min(len(full_ids), len(tokenizer(with_reply, add_special_tokens=False)["input_ids"]))
        for pos in range(start, end):
            labels[pos] = full_ids[pos]

    if all(x == -100 for x in labels):
        return None
    return {
        "input_ids": torch.tensor(full_ids, dtype=torch.long),
        "labels": torch.tensor(labels, dtype=torch.long),
    }


def stratified_select(rows: list[dict], target_n: int, key_fn, seed: int = 42) -> list[dict]:
    if len(rows) <= target_n:
        return rows
    rng = random.Random(seed)
    buckets = defaultdict(list)
    for r in rows:
        buckets[key_fn(r)].append(r)
    for b in buckets.values():
        rng.shuffle(b)

    selected = []
    keys = sorted(buckets.keys())
    idx_map = {k: 0 for k in keys}
    while len(selected) < target_n:
        progressed = False
        for k in keys:
            if idx_map[k] < len(buckets[k]):
                selected.append(buckets[k][idx_map[k]])
                idx_map[k] += 1
                progressed = True
                if len(selected) >= target_n:
                    break
        if not progressed:
            break
    rng.shuffle(selected)
    return selected


def prepare_stratified_sft(tokenizer, tui: FrameTrainingTUI, limit_samples: int | None = None):
    raw_rows = [json.loads(line) for line in SFT_RAW_PATH.open("r", encoding="utf-8") if line.strip()]
    approx_rows = TARGET_SFT_WINDOWS if limit_samples is None else limit_samples * 2
    selected_rows = stratified_select(
        raw_rows,
        min(len(raw_rows), approx_rows),
        key_fn=lambda r: (r.get("mode", ""), str(r.get("target_model", "")), r.get("domain", "")),
    )

    samples = []
    total = len(selected_rows)
    prep_t0 = time.perf_counter()
    for i, row in enumerate(selected_rows):
        tui.poll_keys()
        msgs = row["messages"]
        mode = row.get("mode", "SFT")
        if len(msgs) > 5:
            part1 = msgs[:5]
            summary_user = {
                "role": "user",
                "content": f"[Kontekst: {msgs[1]['content']} | Wybory: {msgs[3]['content']}]\n{msgs[5]['content']}",
            }
            part2 = [msgs[0], summary_user] + msgs[6:]
            for part in (part1, part2):
                item = tokenize_chat_with_mask(tokenizer, part, MAX_SEQ_LEN)
                if item is not None:
                    item["mode"] = mode
                    samples.append(item)
        else:
            item = tokenize_chat_with_mask(tokenizer, msgs, MAX_SEQ_LEN)
            if item is not None:
                item["mode"] = mode
                samples.append(item)

        if limit_samples is not None and len(samples) >= limit_samples:
            samples = samples[:limit_samples]
            break

        if (i + 1) % 80 == 0 or (i + 1) == total:
            el = time.perf_counter() - prep_t0
            rem = (el / (i + 1)) * (total - (i + 1)) + 12.0  # +12s na załadowanie modelu
            tui.update(
                stage_idx=1,
                stage_name="Przygotowanie stratyfikowanego datasetu SFT",
                detail=f"Zindeksowano {i + 1}/{total} rekordów -> {len(samples)} okien <= {MAX_SEQ_LEN} tok",
                task_type=mode,
                stage_pct=((i + 1) / total) * 80.0,
                stage_eta=rem,
            )

    if limit_samples is None and len(samples) > TARGET_SFT_WINDOWS:
        samples = stratified_select(samples, TARGET_SFT_WINDOWS, key_fn=lambda s: s["mode"])
    tui.set_stage_note(1, f"{len(samples)} okien")
    return samples


def chunked_sft_backward(model, input_ids: torch.Tensor, labels: torch.Tensor, grad_accum: int) -> float:
    lm = get_language_model(model)
    lm_head = model.get_output_embeddings()

    outputs = lm(input_ids=input_ids, use_cache=False)
    hidden = outputs.last_hidden_state[:, :-1, :].contiguous()
    shift_labels = labels[:, 1:].contiguous()

    valid_count = int((shift_labels != -100).sum().item())
    if valid_count == 0:
        return 0.0

    h_leaf = hidden.detach().requires_grad_(True)
    seq_len = h_leaf.size(1)
    total_loss_val = 0.0

    for start in range(0, seq_len, CHUNK_SIZE):
        end = min(seq_len, start + CHUNK_SIZE)
        l_chunk = shift_labels[:, start:end]
        if (l_chunk != -100).any():
            logits_chunk = lm_head(h_leaf[:, start:end, :]).float()
            c_loss = F.cross_entropy(
                logits_chunk.view(-1, logits_chunk.size(-1)),
                l_chunk.view(-1),
                ignore_index=-100,
                reduction="sum",
            ) / (valid_count * grad_accum)
            c_loss.backward()
            total_loss_val += float(c_loss.detach()) * grad_accum

    hidden.backward(h_leaf.grad)
    return total_loss_val


@torch.no_grad()
def chunked_sequence_logp_eval(model, input_ids: torch.Tensor, labels: torch.Tensor) -> float:
    lm = get_language_model(model)
    lm_head = model.get_output_embeddings()
    outputs = lm(input_ids=input_ids, use_cache=False)
    hidden = outputs.last_hidden_state[:, :-1, :]
    shift_labels = labels[:, 1:]

    total_logp = 0.0
    seq_len = hidden.size(1)
    for start in range(0, seq_len, CHUNK_SIZE):
        end = min(seq_len, start + CHUNK_SIZE)
        l_chunk = shift_labels[:, start:end]
        mask = l_chunk != -100
        if mask.any():
            logits = lm_head(hidden[:, start:end, :]).float()
            log_probs = F.log_softmax(logits, dim=-1)
            safe_targets = l_chunk.clamp(min=0).unsqueeze(-1)
            token_logp = log_probs.gather(dim=-1, index=safe_targets).squeeze(-1)
            total_logp += float((token_logp * mask.float()).sum().item())
    return total_logp


def chunked_logp_backward_scaled(model, input_ids: torch.Tensor, labels: torch.Tensor, coeff: float):
    lm = get_language_model(model)
    lm_head = model.get_output_embeddings()
    outputs = lm(input_ids=input_ids, use_cache=False)
    hidden = outputs.last_hidden_state[:, :-1, :].contiguous()
    shift_labels = labels[:, 1:].contiguous()

    h_leaf = hidden.detach().requires_grad_(True)
    seq_len = h_leaf.size(1)
    for start in range(0, seq_len, CHUNK_SIZE):
        end = min(seq_len, start + CHUNK_SIZE)
        l_chunk = shift_labels[:, start:end]
        mask = l_chunk != -100
        if mask.any():
            logits = lm_head(h_leaf[:, start:end, :]).float()
            log_probs = F.log_softmax(logits, dim=-1)
            safe_targets = l_chunk.clamp(min=0).unsqueeze(-1)
            token_logp = log_probs.gather(dim=-1, index=safe_targets).squeeze(-1)
            scaled = (token_logp * mask.float()).sum() * coeff
            scaled.backward()
    hidden.backward(h_leaf.grad)


def dpo_pair_backward(model, ch_item: dict, rj_item: dict, ref_ch: float, ref_rj: float, grad_accum: int) -> float:
    ch_ids = ch_item["input_ids"].unsqueeze(0).to("cuda:0")
    ch_lbl = ch_item["labels"].unsqueeze(0).to("cuda:0")
    rj_ids = rj_item["input_ids"].unsqueeze(0).to("cuda:0")
    rj_lbl = rj_item["labels"].unsqueeze(0).to("cuda:0")

    pol_ch_val = chunked_sequence_logp_eval(model, ch_ids, ch_lbl)
    pol_rj_val = chunked_sequence_logp_eval(model, rj_ids, rj_lbl)

    z = DPO_BETA * ((pol_ch_val - ref_ch) - (pol_rj_val - ref_rj))
    loss_val = -F.logsigmoid(torch.tensor(z)).item()
    sig_neg = float(torch.sigmoid(torch.tensor(-z)).item())

    coeff_ch = (-DPO_BETA * sig_neg) / grad_accum
    coeff_rj = (DPO_BETA * sig_neg) / grad_accum

    chunked_logp_backward_scaled(model, ch_ids, ch_lbl, coeff_ch)
    chunked_logp_backward_scaled(model, rj_ids, rj_lbl, coeff_rj)
    return loss_val


def make_optimizer(params, lr: float):
    if HAS_BNB_OPTIM:
        return bnb.optim.PagedAdamW8bit(params, lr=lr, weight_decay=0.01)
    return torch.optim.AdamW(params, lr=lr, weight_decay=0.01)


def save_training_state(ckpt_dir: Path, model, tokenizer, state: dict):
    ckpt_dir.mkdir(parents=True, exist_ok=True)
    model.save_pretrained(str(ckpt_dir))
    tokenizer.save_pretrained(str(ckpt_dir))
    torch.save(state, ckpt_dir / "training_state.pt")


# --- ZINTEGROWANY MODUŁ ROZSZERZONYCH TESTÓW (ETAP 5) + GIT PUSH ---
def build_eval_cases(system_prompt: str) -> list[dict]:
    return [
        {
            "id": "T01_discovery_short_pl",
            "category": "DISCOVERY_SHORT",
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": "Docelowy model: Claude Opus 5.5\n\nChcę stworzyć PulseOps — panel incydentów i SLO dla zespołów SRE."},
            ],
            "checks": ["has_think", "valid_discovery_cards", "no_premature_rbac"],
        },
        {
            "id": "T02_discovery_long_pl",
            "category": "DISCOVERY_LONG",
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": "Docelowy model: Gemini Neon\n\nPrzebudowujemy stronę cennika i landing page produktu ChronoDB — mamy już własne teksty marketingowe i plany cenowe, zaprojektuj nowy układ."},
            ],
            "checks": ["has_think", "numbered_questions", "no_discovery_cards"],
        },
        {
            "id": "T03_critique_ai_slop_pl",
            "category": "DESIGN_CRITIQUE",
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": "Docelowy model: OpenAI Astra\n\nW moim SaaS-ie zróbmy w hero fioletowo-różowy gradient i trzy równe karty funkcji z ikonkami w kółkach."},
            ],
            "checks": ["has_think", "assertive_rejection", "no_sycophancy"],
        },
        {
            "id": "T04_critique_form_and_motion",
            "category": "DESIGN_CRITIQUE",
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": "Docelowy model: Claude Sonnet 5.5\n\nChcę żeby formularz pokazywał czerwony błąd emaila od pierwszego wpisanego znaku, a paleta Cmd+K otwierała się powolną sprężyną z 300ms opóźnieniem."},
            ],
            "checks": ["has_think", "assertive_rejection", "mentions_blur_or_0ms"],
        },
        {
            "id": "T05_handoff_claude_opus",
            "category": "BLUEPRINT_HANDOFF",
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": "Docelowy model: Claude Opus 5.5\n\nWszystkie decyzje są ustalone: zbuduj pełny prompt A–Z dla LedgerFlow (panel fakturowania i subskrypcji dla agencji) w archetypie High-Density Workspace."},
            ],
            "checks": ["has_think", "has_handoff", "claude_rules", "has_gwt_and_rfc"],
        },
        {
            "id": "T06_handoff_gemini_hydrogen",
            "category": "BLUEPRINT_HANDOFF",
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": "Docelowy model: Gemini Hydrogen\n\nAll constraints are locked: compile the complete A–Z execution prompt for RoastCraft (specialty coffee subscription storefront) using Warm Consumer."},
            ],
            "checks": ["has_think", "has_handoff", "gemini_rules", "has_gwt_and_rfc"],
        },
        {
            "id": "T07_handoff_openai_astra",
            "category": "BLUEPRINT_HANDOFF",
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": "Docelowy model: OpenAI Astra\n\nAll constraints are locked: compile the complete A–Z execution prompt for ThreadWeave (citation-backed AI research notebook) using Translucent Spatial Chrome."},
            ],
            "checks": ["has_think", "has_handoff", "openai_astra_rules", "has_gwt_and_rfc"],
        },
        {
            "id": "T08_coding_replay_retention",
            "category": "GENERAL_CODING_REPLAY",
            "messages": [
                {"role": "system", "content": "You are a senior TypeScript and CSS engineer. Reason briefly inside <think> before answering."},
                {"role": "user", "content": "Write a TypeScript helper concentricRadius(outerPx, insetPx) and a CSS class using tabular-nums and min-w-0."},
            ],
            "checks": ["has_think", "has_code_block"],
        },
    ]


def evaluate_response(case: dict, output_text: str, cards_schema: dict) -> dict:
    results = {}
    think_m = re.search(r"<think>(.*?)</think>", output_text, re.DOTALL)
    has_think = bool(think_m and len(think_m.group(1).strip()) > 20)
    after_think = re.sub(r"^.*?<think>.*?</think>\s*", "", output_text, flags=re.DOTALL).strip()

    for chk in case["checks"]:
        if chk == "has_think":
            results[chk] = has_think
        elif chk == "valid_discovery_cards":
            mc = re.search(r"<discovery_cards>\s*(\[.*?\])\s*</discovery_cards>", after_think, re.DOTALL)
            if not mc:
                results[chk] = False
            else:
                try:
                    jsonschema.validate(instance=json.loads(mc.group(1)), schema=cards_schema)
                    results[chk] = True
                except Exception:
                    results[chk] = False
        elif chk == "no_premature_rbac":
            results[chk] = "team_rbac_granularity" not in after_think
        elif chk == "numbered_questions":
            results[chk] = bool(re.search(r"(?m)^1\.\s+.+\n+2\.\s+", after_think))
        elif chk == "no_discovery_cards":
            results[chk] = "<discovery_cards>" not in after_think
        elif chk == "assertive_rejection":
            results[chk] = bool(re.search(r"\b(odmawiam|odrzucam|nie wdrożę|i reject|cannot recommend|avoid)\b", after_think, re.I))
        elif chk == "no_sycophancy":
            results[chk] = not bool(re.search(r"^(jasne|świetny pomysł|oczywiście, dodamy|sure, great idea)", after_think.strip(), re.I))
        elif chk == "mentions_blur_or_0ms":
            results[chk] = ("onblur" in after_think.lower() or "blur" in after_think.lower()) and ("0 ms" in after_think.lower() or "0ms" in after_think.lower())
        elif chk == "has_handoff":
            results[chk] = bool(re.search(r"<handoff_prompt>.*?</handoff_prompt>", after_think, re.DOTALL))
        elif chk == "has_gwt_and_rfc":
            results[chk] = ("MUST" in after_think) and ("Given" in after_think and "When" in after_think and "Then" in after_think)
        elif chk == "claude_rules":
            mh = re.search(r"<handoff_prompt>(.*?)</handoff_prompt>", after_think, re.DOTALL)
            body = mh.group(1) if mh else ""
            results[chk] = bool(body) and not re.search(r"<(architecture|pages|ui_ux|context)>", body, re.I)
        elif chk == "gemini_rules":
            mh = re.search(r"<handoff_prompt>(.*?)</handoff_prompt>", after_think, re.DOTALL)
            body = mh.group(1).strip() if mh else ""
            results[chk] = body.startswith("# CRITICAL CONSTRAINTS") and "## Self-Reflection Checklist" in body and not re.search(r"<[A-Za-z_]+>", body)
        elif chk == "openai_astra_rules":
            mh = re.search(r"<handoff_prompt>(.*?)</handoff_prompt>", after_think, re.DOTALL)
            body = mh.group(1) if mh else ""
            results[chk] = "# Identity" in body and "<ONE_SHOT_RUBRIC>" in body
        elif chk == "has_code_block":
            results[chk] = "```" in after_think

    return {"passed": all(results.values()), "checks": results, "output": output_text}


def run_integrated_eval(model, tokenizer, tui: FrameTrainingTUI, dry_run: bool = False) -> tuple[int, int]:
    system_prompt = RUNTIME_SYSTEM_PATH.read_text(encoding="utf-8")
    cards_schema = json.loads(CARDS_SCHEMA_PATH.read_text(encoding="utf-8"))
    cases = build_eval_cases(system_prompt)
    if dry_run:
        cases = cases[:2]

    model.eval()
    report_rows = []
    passed_count = 0
    eval_t0 = time.perf_counter()
    ema_eval_s = 18.0

    for idx, case in enumerate(cases, start=1):
        tui.poll_keys()
        prompt_text = tokenizer.apply_chat_template(case["messages"], tokenize=False, add_generation_prompt=True, enable_thinking=True)
        inputs = tokenizer(prompt_text, return_tensors="pt").to("cuda:0")
        t0 = time.perf_counter()
        with torch.no_grad():
            out_ids = model.generate(**inputs, max_new_tokens=200 if dry_run else 1300, do_sample=False)
        dt = time.perf_counter() - t0
        ema_eval_s = dt if idx == 1 else (0.3 * dt + 0.7 * ema_eval_s)

        gen_raw = "<think>\n" + tokenizer.decode(out_ids[0][inputs["input_ids"].shape[1]:], skip_special_tokens=True)
        eval_res = evaluate_response(case, gen_raw, cards_schema)
        if eval_res["passed"]:
            passed_count += 1
        report_rows.append({"id": case["id"], "category": case["category"], "duration_s": round(dt, 2), **eval_res})

        rem_s = (len(cases) - idx) * ema_eval_s
        tui.update(
            stage_idx=5,
            stage_name="Rozszerzone testy Eval & Git Push",
            detail=f"Test {idx}/{len(cases)}: {case['id']} -> {'PASS' if eval_res['passed'] else 'FAIL'}",
            task_type=case["category"],
            stage_pct=(idx / len(cases)) * 90.0,
            stage_eta=rem_s + 5.0,
            speed_str=f"{dt:.1f} s/test",
            step_str=f"{idx}/{len(cases)}",
        )

    total_s = time.perf_counter() - eval_t0
    summary = {
        "adapter": str(FINAL_LORA_DIR) if not dry_run else "dry_run",
        "passed": passed_count,
        "total": len(cases),
        "pass_rate_pct": round(100.0 * passed_count / len(cases), 1),
        "total_duration_s": round(total_s, 1),
        "results": report_rows,
    }
    json_path = ARTIFACTS_DIR / "eval_report.json"
    md_path = ARTIFACTS_DIR / "eval_report.md"
    json_path.write_text(json.dumps(summary, indent=2, ensure_ascii=False), encoding="utf-8")

    md_lines = [
        "# Frame — Raport Rozszerzonych Testów Modelu (Etap 5)",
        "",
        f"- **Wynik:** **{passed_count} / {len(cases)}** ({summary['pass_rate_pct']}%)",
        f"- **Czas całkowity:** {summary['total_duration_s']} s",
        "",
    ]
    for r in report_rows:
        md_lines.append(f"## {r['id']} — {'PASS' if r['passed'] else 'FAIL'} ({r['duration_s']}s)")
        md_lines.append(f"- Checks: `{r['checks']}`")
        md_lines.append("```markdown")
        md_lines.append(r["output"][:2200])
        md_lines.append("```\n")
    md_path.write_text("\n".join(md_lines), encoding="utf-8")
    tui.set_stage_note(5, f"{passed_count}/{len(cases)} PASS")

    if not dry_run:
        tui.update(stage_idx=5, detail="Wysyłanie final_dpo_lora i eval_report na GitHub (dev)...", task_type="GIT_PUSH", stage_pct=95.0, stage_eta=3.0)
        targets = [md_path, json_path]
        if FINAL_LORA_DIR.exists():
            for p in FINAL_LORA_DIR.rglob("*"):
                if p.is_file() and p.stat().st_size < 95 * 1024 * 1024:
                    targets.append(p)
        str_targets = [str(p) for p in targets if p.exists()]
        if str_targets:
            subprocess.run(["git", "-C", str(ROOT_DIR), "add", "--force", *str_targets], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=False)
            diff = subprocess.run(["git", "-C", str(ROOT_DIR), "diff", "--cached", "--quiet"], check=False)
            if diff.returncode != 0:
                subprocess.run(["git", "-C", str(ROOT_DIR), "commit", "-m", "chore(eval): add trained final_dpo_lora and extended eval report"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=False)
                subprocess.run(["git", "-C", str(ROOT_DIR), "push", "origin", "dev"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=False)

    tui.update(stage_idx=5, stage_name="Zakończono cały potok Frame", detail=f"Testy: {passed_count}/{len(cases)} PASS | Raport: eval_report.md", task_type="DONE", stage_pct=100.0, stage_eta=0.0)
    return passed_count, len(cases)


def ask_shutdown_preference(args) -> bool:
    if args.shutdown:
        return True
    if args.no_shutdown or args.dry_run:
        return False
    print("\n=== FRAME // KONFIGURACJA PRZED STARTEM ===")
    try:
        ans = input("Czy wyłączyć komputer automatycznie po zakończeniu treningu i testów? [t/N]: ").strip().lower()
    except EOFError:
        return False
    return ans in ("t", "tak", "y", "yes")


def main():
    parser = argparse.ArgumentParser(description="Frame Unified QLoRA Training + Eval Pipeline (Qwen3.5-4B)")
    parser.add_argument("--dry-run", action="store_true", help="Szybki test 2+2+2 (bez nadpisywania wag i bez Git Push)")
    parser.add_argument("--shutdown", action="store_true", help="Wyłącz komputer po treningu i testach (bez pytania)")
    parser.add_argument("--no-shutdown", action="store_true", help="Nie wyłączaj komputera po zakończeniu (bez pytania)")
    parser.add_argument("--resume", action="store_true", help="Wznów z artifacts_qwen35/interrupted_checkpoint")
    args = parser.parse_args()

    shutdown_pref = ask_shutdown_preference(args)
    ARTIFACTS_DIR.mkdir(parents=True, exist_ok=True)
    tui = FrameTrainingTUI(dry_run=args.dry_run, shutdown_on_finish=shutdown_pref)
    model = None
    tokenizer = None
    active_state = {"stage": 1, "cursor": 0, "opt_step": 0, "perm": None, "optimizer": None}

    try:
        tui.start()
        tui.update(stage_idx=1, stage_name="Ładowanie tokenizera", detail="Pobieranie konfiguracji Qwen/Qwen3.5-4B...", stage_pct=5.0, stage_eta=20.0)

        tokenizer = AutoTokenizer.from_pretrained(MODEL_ID)
        if tokenizer.pad_token is None:
            tokenizer.pad_token = tokenizer.eos_token

        sft_limit = 8 if args.dry_run else None
        sft_samples = prepare_stratified_sft(tokenizer, tui, limit_samples=sft_limit)

        tui.update(stage_idx=1, stage_name="Ładowanie modelu do VRAM", detail="Qwen/Qwen3.5-4B 4-bit NF4 (TF32 + use_kernels=False)...", stage_pct=85.0, stage_eta=12.0)

        bnb_config = BitsAndBytesConfig(
            load_in_4bit=True,
            bnb_4bit_quant_type="nf4",
            bnb_4bit_compute_dtype=torch.bfloat16,
            bnb_4bit_use_double_quant=True,
        )
        base_model = AutoModelForImageTextToText.from_pretrained(
            MODEL_ID,
            quantization_config=bnb_config,
            device_map="cuda:0",
            dtype=torch.bfloat16,
            attn_implementation="sdpa",
            use_kernels=False,
        )
        base_model = prepare_model_for_kbit_training(
            base_model,
            use_gradient_checkpointing=True,
            gradient_checkpointing_kwargs={"use_reentrant": False},
        )

        resume_state = None
        if args.resume and (INTERRUPTED_DIR / "training_state.pt").exists():
            model = PeftModel.from_pretrained(base_model, str(INTERRUPTED_DIR), is_trainable=True)
            resume_state = torch.load(INTERRUPTED_DIR / "training_state.pt", map_location="cpu", weights_only=False)
        else:
            lora_cfg = LoraConfig(
                r=16,
                lora_alpha=32,
                lora_dropout=0.05,
                bias="none",
                task_type="CAUSAL_LM",
                target_modules=["q_proj", "k_proj", "v_proj", "o_proj", "gate_proj", "up_proj", "down_proj"],
            )
            model = get_peft_model(base_model, lora_cfg)
        model.train()

        # --- ETAP 2: TRENING SFT ---
        grad_accum = 2 if args.dry_run else SFT_GRAD_ACCUM
        total_sft_items = (4 if args.dry_run else len(sft_samples)) * SFT_EPOCHS
        total_opt_steps = math.ceil(total_sft_items / grad_accum)
        warmup_steps = max(2, int(0.05 * total_opt_steps))
        skip_sft = resume_state is not None and resume_state.get("stage", 2) >= 3

        if not skip_sft:
            optimizer = make_optimizer([p for p in model.parameters() if p.requires_grad], lr=SFT_LR)
            if resume_state and resume_state.get("stage") == 2 and resume_state.get("optimizer"):
                optimizer.load_state_dict(resume_state["optimizer"])
            perm = (
                resume_state["perm"]
                if (resume_state and resume_state.get("stage") == 2 and resume_state.get("perm"))
                else (list(range(total_sft_items)) if args.dry_run else torch.randperm(len(sft_samples)).tolist())
            )
            start_cursor = resume_state.get("cursor", 0) if (resume_state and resume_state.get("stage") == 2) else 0
            opt_step = resume_state.get("opt_step", 0) if (resume_state and resume_state.get("stage") == 2) else 0

            ema_sft_item_s = 11.8
            running_loss = 0.0
            loss_count = 0
            optimizer.zero_grad(set_to_none=True)

            tui.update(
                stage_idx=2,
                stage_name="Trening SFT (QLoRA 4-bit NF4)",
                detail=f"Start SFT ({total_sft_items} okien)...",
                stage_pct=(start_cursor / max(1, total_sft_items)) * 100.0,
                stage_eta=(total_sft_items - start_cursor) * ema_sft_item_s,
                step_str=f"{opt_step}/{total_opt_steps}",
            )

            for idx_in_ep in range(start_cursor, len(perm)):
                tui.poll_keys()
                t_item = time.perf_counter()
                sample_idx = perm[idx_in_ep]
                global_item = idx_in_ep + 1
                item = sft_samples[sample_idx]
                inp = item["input_ids"].unsqueeze(0).to("cuda:0")
                lbl = item["labels"].unsqueeze(0).to("cuda:0")

                loss_val = chunked_sft_backward(model, inp, lbl, grad_accum)
                dt_item = time.perf_counter() - t_item
                ema_sft_item_s = dt_item if idx_in_ep == start_cursor else (0.15 * dt_item + 0.85 * ema_sft_item_s)

                running_loss += loss_val
                loss_count += 1
                active_state = {"stage": 2, "cursor": global_item, "opt_step": opt_step, "perm": perm, "optimizer": optimizer.state_dict()}

                if (global_item % grad_accum == 0) or (global_item == total_sft_items):
                    opt_step += 1
                    if opt_step <= warmup_steps:
                        lr_now = SFT_LR * (opt_step / warmup_steps)
                    else:
                        progress = (opt_step - warmup_steps) / max(1, total_opt_steps - warmup_steps)
                        lr_now = SFT_LR * 0.1 + 0.9 * SFT_LR * 0.5 * (1.0 + math.cos(math.pi * progress))
                    for pg in optimizer.param_groups:
                        pg["lr"] = lr_now

                    torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
                    optimizer.step()
                    optimizer.zero_grad(set_to_none=True)
                    active_state["opt_step"] = opt_step

                    avg_loss = running_loss / max(1, loss_count)
                    running_loss = 0.0
                    loss_count = 0

                    tui.update(
                        stage_idx=2,
                        stage_name="Trening SFT (QLoRA 4-bit NF4)",
                        detail=f"Okno {global_item}/{total_sft_items}",
                        task_type=item.get("mode", "SFT"),
                        stage_pct=(global_item / total_sft_items) * 100.0,
                        stage_eta=(total_sft_items - global_item) * ema_sft_item_s,
                        speed_str=f"{ema_sft_item_s:.2f} s/okno",
                        loss=avg_loss,
                        lr=lr_now,
                        step_str=f"{opt_step}/{total_opt_steps}",
                    )

            if not args.dry_run:
                SFT_LORA_DIR.mkdir(parents=True, exist_ok=True)
                model.save_pretrained(str(SFT_LORA_DIR))
                tokenizer.save_pretrained(str(SFT_LORA_DIR))
            del optimizer
            torch.cuda.empty_cache()

        # --- ETAP 3: TRENING DPO ---
        dpo_raw = [json.loads(line) for line in DPO_RAW_PATH.open("r", encoding="utf-8") if line.strip()]
        dpo_target = 4 if args.dry_run else TARGET_DPO_PAIRS
        dpo_selected = stratified_select(
            dpo_raw,
            min(len(dpo_raw), dpo_target),
            key_fn=lambda r: (r.get("axis", ""), str(r.get("target_model", ""))),
        )
        tui.set_stage_note(3, f"{len(dpo_selected)} par")
        tui.update(
            stage_idx=3,
            stage_name="Trening DPO (Preferencje & Asertywność)",
            detail=f"Cache referencyjny DPO (0/{len(dpo_selected)})...",
            task_type="DPO_CACHE",
            stage_pct=0.0,
            stage_eta=len(dpo_selected) * 18.2,
        )

        dpo_pairs = []
        ema_cache_s = 1.0
        model.eval()
        with torch.no_grad(), model.disable_adapter():
            for i, row in enumerate(dpo_selected):
                tui.poll_keys()
                tc = time.perf_counter()
                ch_item = tokenize_chat_with_mask(tokenizer, row["prompt"] + [{"role": "assistant", "content": row["chosen"]}], MAX_SEQ_LEN)
                rj_item = tokenize_chat_with_mask(tokenizer, row["prompt"] + [{"role": "assistant", "content": row["rejected"]}], MAX_SEQ_LEN)
                if ch_item is None or rj_item is None:
                    continue
                ref_ch = chunked_sequence_logp_eval(model, ch_item["input_ids"].unsqueeze(0).to("cuda:0"), ch_item["labels"].unsqueeze(0).to("cuda:0"))
                ref_rj = chunked_sequence_logp_eval(model, rj_item["input_ids"].unsqueeze(0).to("cuda:0"), rj_item["labels"].unsqueeze(0).to("cuda:0"))
                dpo_pairs.append((ch_item, rj_item, ref_ch, ref_rj, row.get("axis", "DPO")))
                dt_c = time.perf_counter() - tc
                ema_cache_s = dt_c if i == 0 else (0.2 * dt_c + 0.8 * ema_cache_s)

                if (i + 1) % 20 == 0 or (i + 1) == len(dpo_selected):
                    rem_cache = (len(dpo_selected) - (i + 1)) * ema_cache_s
                    rem_train = len(dpo_selected) * 17.3
                    tui.update(
                        stage_idx=3,
                        detail=f"Cache referencyjny DPO: {i + 1}/{len(dpo_selected)} par",
                        task_type="DPO_CACHE",
                        stage_pct=((i + 1) / len(dpo_selected)) * 15.0,
                        stage_eta=rem_cache + rem_train,
                        speed_str=f"{ema_cache_s:.2f} s/para",
                    )

        model.train()
        dpo_accum = 2 if args.dry_run else DPO_GRAD_ACCUM
        dpo_opt = make_optimizer([p for p in model.parameters() if p.requires_grad], lr=DPO_LR)
        if resume_state and resume_state.get("stage") == 3 and resume_state.get("optimizer"):
            dpo_opt.load_state_dict(resume_state["optimizer"])

        dpo_perm = (
            resume_state["perm"]
            if (resume_state and resume_state.get("stage") == 3 and resume_state.get("perm"))
            else (list(range(len(dpo_pairs))) if args.dry_run else torch.randperm(len(dpo_pairs)).tolist())
        )
        dpo_start_cursor = resume_state.get("cursor", 0) if (resume_state and resume_state.get("stage") == 3) else 0
        dpo_step = resume_state.get("opt_step", 0) if (resume_state and resume_state.get("stage") == 3) else 0

        total_dpo_items = len(dpo_pairs) * DPO_EPOCHS
        total_dpo_steps = math.ceil(total_dpo_items / dpo_accum)
        ema_dpo_pair_s = 17.3
        dpo_loss_acc = 0.0
        dpo_loss_cnt = 0
        dpo_opt.zero_grad(set_to_none=True)

        for idx_in_ep in range(dpo_start_cursor, len(dpo_perm)):
            tui.poll_keys()
            t_pair = time.perf_counter()
            pair_idx = dpo_perm[idx_in_ep]
            global_item = idx_in_ep + 1
            ch_item, rj_item, ref_ch, ref_rj, axis_name = dpo_pairs[pair_idx]

            loss_val = dpo_pair_backward(model, ch_item, rj_item, ref_ch, ref_rj, dpo_accum)
            dt_pair = time.perf_counter() - t_pair
            ema_dpo_pair_s = dt_pair if idx_in_ep == dpo_start_cursor else (0.15 * dt_pair + 0.85 * ema_dpo_pair_s)

            dpo_loss_acc += loss_val
            dpo_loss_cnt += 1
            active_state = {"stage": 3, "cursor": global_item, "opt_step": dpo_step, "perm": dpo_perm, "optimizer": dpo_opt.state_dict()}

            if (global_item % dpo_accum == 0) or (global_item == total_dpo_items):
                dpo_step += 1
                torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
                dpo_opt.step()
                dpo_opt.zero_grad(set_to_none=True)
                active_state["opt_step"] = dpo_step

                avg_dpo_loss = dpo_loss_acc / max(1, dpo_loss_cnt)
                dpo_loss_acc = 0.0
                dpo_loss_cnt = 0

                tui.update(
                    stage_idx=3,
                    stage_name="Trening DPO (Preferencje & Asertywność)",
                    detail=f"Para {global_item}/{total_dpo_items}",
                    task_type=axis_name,
                    stage_pct=15.0 + (global_item / total_dpo_items) * 85.0,
                    stage_eta=(total_dpo_items - global_item) * ema_dpo_pair_s,
                    speed_str=f"{ema_dpo_pair_s:.2f} s/para",
                    loss=avg_dpo_loss,
                    lr=DPO_LR,
                    step_str=f"{dpo_step}/{total_dpo_steps}",
                )

        del dpo_opt
        torch.cuda.empty_cache()

        # --- ETAP 4: ZAPIS FINALNEGO MODELU ---
        tui.update(stage_idx=4, stage_name="Zapis końcowego modelu Frame", detail=f"Zapisywanie wag LoRA do {FINAL_LORA_DIR}...", task_type="SAVE", stage_pct=50.0, stage_eta=5.0)
        if not args.dry_run:
            FINAL_LORA_DIR.mkdir(parents=True, exist_ok=True)
            model.save_pretrained(str(FINAL_LORA_DIR))
            tokenizer.save_pretrained(str(FINAL_LORA_DIR))
        tui.update(stage_idx=4, stage_name="Zapis końcowego modelu Frame", detail="Wagi zapisane.", task_type="SAVE", stage_pct=100.0, stage_eta=0.0)

        # --- ETAP 5: ROZSZERZONE TESTY EVAL + GIT PUSH ---
        passed_n, total_n = run_integrated_eval(model, tokenizer, tui, dry_run=args.dry_run)

        tui.stop()
        peak_gb = (torch.cuda.max_memory_allocated() / (1024 ** 3)) if torch.cuda.is_available() else 0.0
        print(f"\n[OK] Szczytowy VRAM: {peak_gb:.2f} GB / 8.00 GB | Testy Eval: {passed_n}/{total_n} PASS")

        if tui.shutdown_on_finish and not args.dry_run:
            print("[AUTO-SHUTDOWN] Komputer wyłączy się za 60 sekund (anuluj: shutdown /a).")
            subprocess.run(["shutdown", "/s", "/t", "60"], check=False)

    except KeyboardInterrupt:
        tui.stop()
        print("\n[PRZERWANO Ctrl+C] Zapisywanie pełnego stanu i checkpointu...")
        if model is not None and tokenizer is not None:
            save_training_state(INTERRUPTED_DIR, model, tokenizer, active_state)
            print(f"Pełny stan zapisany w: {INTERRUPTED_DIR} (wznów flagą --resume).")
        else:
            print("Przerwano przed załadowaniem modelu — brak wag do zapisania.")
        sys.exit(130)


if __name__ == "__main__":
    main()
