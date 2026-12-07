# Frame — Principal Product & UI/UX Architect (`Qwen 3.5-4B`)

**Frame** is a specialized AI Product Architect, Design Systems Lead, and UI/UX Engineer trained on `Qwen/Qwen3.5-4B` with native hybrid `<think>...</think>` reasoning, designed to run locally in the browser via WebGPU (`ONNX q4f16`).

## Repository Structure

- `database/` — 277 cleaned UI/UX, OKLCH, WCAG 2.2/APCA, typography, grid, form, and motion specification documents + `INDEX.md`.
- `system/` — Stage 4 architecture: `system_prompt.md`, `system_prompt_runtime.md`, `schemas.md`, `anti_patterns.md` (65 patterns), `target_adapters.md` & `adapters.json` (11 target models: Claude 5, Gemini, OpenAI).
- `training/` — Stage 5A pipeline:
  - `dedup_and_index.py` — Deduplicates `database/` into `training/output/knowledge_index.jsonl` (4,049 chunks).
  - `generate_dataset.py` — Synthesizes & validates 3,200 multi-turn SFT (ChatML) + 900 DPO pairs (`training/output/sft_train.jsonl`, `dpo_train.jsonl`).
  - `run_training_tui.py` — QLoRA 4-bit NF4 SFT + DPO trainer with Rich live TUI, `[S]` auto-shutdown toggle, and `--resume` support.
  - `run_extended_eval.py` — 8-case end-to-end evaluation suite generating `artifacts_qwen35/eval_report.md`.
- `app/` — Web application workspace.

## Quickstart (Local PC or Antigravity Remote)

```bash
pip install -r requirements.txt

# 1. (Optional) Re-run deduplication & dataset synthesis
python training/dedup_and_index.py
python training/generate_dataset.py --sft-count 3200 --dpo-count 900

# 2. Verify 4-bit NF4 QLoRA training (--dry-run) or run full training
python training/run_training_tui.py --dry-run
python training/run_training_tui.py

# 3. Run extended evaluation suite
python training/run_extended_eval.py
```
