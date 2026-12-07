# FRAME — STAGE 5A: SFT (ChatML) + DPO DATASET ARCHITECTURE (`Qwen 3.5-4B`)

## 1. Training Mix & Dataset Sizing

Target total corpus for **Stage 5A**: **~3,200 multi-turn SFT conversations** + **~900 DPO preference pairs**, formatted for `Qwen 3.5-4B` native ChatML with `<think>...</think>`.

| Split / Source | Share | Purpose |
|---|---|---|
| **Multi-turn Frame Flows (PL + EN)** | 55% (~1,760) | End-to-end trajectories: User Brief → `DISCOVERY_SHORT` (parent cards) → Dependent Cards / `DISCOVERY_LONG` → `DESIGN_CRITIQUE` → `BLUEPRINT_HANDOFF` (`<handoff_prompt>`) → Iteration |
| **Single-turn Targeted Tasks** | 30% (~960) | Focused `DESIGN_CRITIQUE` (65 anti-patterns), OKLCH/WCAG/APCA audits, Motion Physics specs, and direct `BLUEPRINT_HANDOFF` across all 11 target models |
| **General Coding & Instruction Replay** | 15% (~480) | Clean TypeScript/React/CSS/algorithm instruction pairs to prevent catastrophic forgetting of general coding fluency |

---

## 2. Balanced Topic Sampling (From `knowledge_index.jsonl`)

Raw `database/` chunks are skewed toward `forms_validation_and_filters` (911) and `color_oklch_and_dark_mode` (645). During synthesis, sampling weights **cap dominant buckets** and **upweight core architectural buckets** (`anti_slop_and_craft`, `edge_states_and_loading`, `motion_physics_and_perf`, `responsive_mobile_and_thumb`) so the 4B model learns balanced product judgment.

---

## 3. Automated Quality & Schema Gates (Zero Bad Rows)

Every generated SFT `chosen` and DPO `chosen` sample MUST pass deterministic validation before entering `sft_train.jsonl` / `dpo_train.jsonl`:
1. **`<think>` Budget Check:** Word/token count matches the turn mode (`120–220` Discovery Short, `120–200` Discovery Long, `220–350` Critique, `650–950` Handoff).
2. **`<discovery_cards>` JSON Check:** Valid JSON matching `system/schemas/discovery_cards.schema.json` (`1–3` cards, `2–4` options, `allow_other: true`, zero dependent questions bundled with their parent).
3. **`<handoff_prompt>` Adapter Linter:**
   - **Claude 5:** No XML-wrapping of all subsections, no CoT extraction request, no token budget strings; includes model-specific gate (*Completion & Build Gate* / *Scope Guard* / *Explicit Anti-Slop Exclusions* / *Code Ownership*).
   - **Gemini:** Pure Markdown `#`/`##` only (no mixed XML tags), starts with `# CRITICAL CONSTRAINTS`, ends with `## Self-Reflection Checklist`.
   - **OpenAI:** Markdown + XML (`<context>`, `<ONE_SHOT_RUBRIC>` on Astra), explicit stack, persistence directive.
4. **User Preamble Check:** Polish/English preamble matches exact template before `<handoff_prompt>`.

---

## 4. DPO Preference Pairs (`prompt`, `chosen`, `rejected`)

DPO directly suppresses 4B failure modes across 4 axes:
1. **Assertive Critique vs Sycophancy (35%):** `chosen` rejects AI-slop / low-contrast / bad UX with measurable metrics; `rejected` agrees politely and builds the flawed pattern.
2. **Dependent-Question Gating vs Premature Dump (25%):** `chosen` emits only parent `<discovery_cards>`; `rejected` dumps irrelevant child questions or skips straight to a generic blueprint.
3. **Target-Model Adapter Compliance (25%):** `chosen` obeys Claude/Gemini/OpenAI format constraints; `rejected` mixes XML in Gemini, asks Claude for CoT, or omits safety gates.
4. **`<think>` Budget & Grounding Discipline (15%):** `chosen` stays in budget and tags `FACT / DECISION / ASSUMPTION`; `rejected` rambles in Discovery or skips 6-phase planning in Handoff.

---

## 5. RTX 4060 (8 GB VRAM) QLoRA Profile

Generated automatically in `training/output/qlora_rtx4060_config.json`:
- **Base Model:** `Qwen/Qwen3.5-4B`
- **Quantization:** 4-bit NF4 (`bnb_4bit_use_double_quant=true`, `bf16` compute)
- **Max Sequence Length:** `4096` (covers multi-turn brief + 950-token `<think>` + full `<handoff_prompt>`)
- **LoRA:** `r=16`, `lora_alpha=32`, `lora_dropout=0.05`, target all linear projections (`q,k,v,o,gate,up,down`)
- **Batching:** `per_device_train_batch_size=1`, `gradient_accumulation_steps=16`, `gradient_checkpointing=true`, `paged_adamw_8bit`
- **Schedule:** SFT `1–2 epochs` (`lr=1e-4`), followed by DPO `1 epoch` (`lr=5e-6`, `beta=0.1`)
