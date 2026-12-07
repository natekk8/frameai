import os
import re
import sys
import json
import time
import argparse
import warnings
import subprocess
from pathlib import Path

os.environ["TOKENIZERS_PARALLELISM"] = "false"
os.environ["TRANSFORMERS_NO_ADVISORY_WARNINGS"] = "1"
os.environ["HF_HUB_DISABLE_PROGRESS_BARS"] = "1"
os.environ["HF_HUB_DISABLE_SYMLINKS_WARNING"] = "1"
warnings.filterwarnings("ignore")

if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass

import torch
import jsonschema
from transformers import AutoTokenizer, AutoModelForImageTextToText, BitsAndBytesConfig
from transformers.utils import logging as hf_logging
from peft import PeftModel

hf_logging.set_verbosity_error()
hf_logging.disable_progress_bar()

ROOT = Path(__file__).resolve().parent.parent
RUNTIME_SYSTEM_PATH = ROOT / "system" / "system_prompt_runtime.md"
CARDS_SCHEMA_PATH = ROOT / "system" / "schemas" / "discovery_cards.schema.json"
DEFAULT_ADAPTER_DIR = ROOT / "artifacts_qwen35" / "final_dpo_lora"
OUT_DIR = ROOT / "artifacts_qwen35"


def build_test_suite(system_prompt: str) -> list[dict]:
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
            "target_model": "Claude Opus 5.5",
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": "Docelowy model: Claude Opus 5.5\n\nWszystkie decyzje są ustalone: zbuduj pełny prompt A–Z dla LedgerFlow (panel fakturowania i subskrypcji dla agencji) w archetypie High-Density Workspace."},
            ],
            "checks": ["has_think", "has_handoff", "claude_rules", "has_gwt_and_rfc"],
        },
        {
            "id": "T06_handoff_gemini_hydrogen",
            "category": "BLUEPRINT_HANDOFF",
            "target_model": "Gemini Hydrogen",
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": "Docelowy model: Gemini Hydrogen\n\nAll constraints are locked: compile the complete A–Z execution prompt for RoastCraft (specialty coffee subscription storefront) using Warm Consumer."},
            ],
            "checks": ["has_think", "has_handoff", "gemini_rules", "has_gwt_and_rfc"],
        },
        {
            "id": "T07_handoff_openai_astra",
            "category": "BLUEPRINT_HANDOFF",
            "target_model": "OpenAI Astra",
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

    passed = all(results.values())
    return {"passed": passed, "checks": results, "output": output_text}


def git_commit_and_push(adapter_path: Path, md_path: Path, json_path: Path):
    """Zapisuje raporty ewaluacji i final_dpo_lora (pliki < 95 MB) na branch dev."""
    targets = [md_path, json_path]
    if adapter_path.exists() and adapter_path.is_dir():
        for p in adapter_path.rglob("*"):
            if p.is_file() and p.stat().st_size < 95 * 1024 * 1024:
                targets.append(p)
    str_targets = [str(p) for p in targets if p.exists()]
    if not str_targets:
        return
    print("[GIT] Dodawanie raportów i wag LoRA do repozytorium...")
    subprocess.run(["git", "-C", str(ROOT), "add", "--force", *str_targets], check=False)
    diff = subprocess.run(["git", "-C", str(ROOT), "diff", "--cached", "--quiet"], check=False)
    if diff.returncode != 0:
        subprocess.run(
            ["git", "-C", str(ROOT), "commit", "-m", "chore(eval): add trained final_dpo_lora and extended eval report"],
            check=False,
        )
        res = subprocess.run(["git", "-C", str(ROOT), "push", "origin", "dev"], check=False)
        if res.returncode == 0:
            print("[GIT] Wypchnięto na branch dev (github.com/natekk8/frameai).")
        else:
            print("[GIT] Uwaga: git push nie powiódł się (sprawdź sieć/uwierzytelnienie).")
    else:
        print("[GIT] Brak nowych zmian do wypchnięcia.")


def main():
    parser = argparse.ArgumentParser(description="Frame Extended Model Evaluation Suite (Etap 6)")
    parser.add_argument("--adapter", type=str, default=str(DEFAULT_ADAPTER_DIR), help="Ścieżka do wytrenowanych wag LoRA")
    parser.add_argument("--base-only", action="store_true", help="Testuj surowy model bazowy bez adaptera LoRA")
    parser.add_argument("--max-new-tokens", type=int, default=1400)
    parser.add_argument("--no-push", action="store_true", help="Pomiń automatyczny git commit + push po testach")
    parser.add_argument("--shutdown", action="store_true", help="Wyłącz komputer po zakończeniu testów (60s opóźnienia)")
    args = parser.parse_args()

    system_prompt = RUNTIME_SYSTEM_PATH.read_text(encoding="utf-8")
    cards_schema = json.loads(CARDS_SCHEMA_PATH.read_text(encoding="utf-8"))
    cases = build_test_suite(system_prompt)

    print(f"[EVAL] Ładowanie Qwen/Qwen3.5-4B (4-bit NF4, use_kernels=False)...")
    bnb_config = BitsAndBytesConfig(
        load_in_4bit=True,
        bnb_4bit_quant_type="nf4",
        bnb_4bit_compute_dtype=torch.bfloat16,
        bnb_4bit_use_double_quant=True,
    )
    tokenizer = AutoTokenizer.from_pretrained("Qwen/Qwen3.5-4B")
    base_model = AutoModelForImageTextToText.from_pretrained(
        "Qwen/Qwen3.5-4B",
        quantization_config=bnb_config,
        device_map="cuda:0",
        dtype=torch.bfloat16,
        attn_implementation="sdpa",
        use_kernels=False,
    )

    adapter_path = Path(args.adapter)
    if not args.base_only and adapter_path.exists():
        print(f"[EVAL] Nakładanie adaptera LoRA: {adapter_path}")
        model = PeftModel.from_pretrained(base_model, str(adapter_path))
    else:
        print("[EVAL] Tryb BASE-ONLY (bez adaptera LoRA)")
        model = base_model
    model.eval()

    report_rows = []
    passed_count = 0
    t_start = time.perf_counter()

    for idx, case in enumerate(cases, start=1):
        prompt_text = tokenizer.apply_chat_template(case["messages"], tokenize=False, add_generation_prompt=True, enable_thinking=True)
        inputs = tokenizer(prompt_text, return_tensors="pt").to("cuda:0")
        t0 = time.perf_counter()
        with torch.no_grad():
            out_ids = model.generate(**inputs, max_new_tokens=args.max_new_tokens, do_sample=False)
        gen_raw = "<think>\n" + tokenizer.decode(out_ids[0][inputs["input_ids"].shape[1]:], skip_special_tokens=True)
        eval_res = evaluate_response(case, gen_raw, cards_schema)
        dt = time.perf_counter() - t0
        if eval_res["passed"]:
            passed_count += 1
        status = "PASS" if eval_res["passed"] else "FAIL"
        print(f"  [{idx}/{len(cases)}] {case['id']:<28} | {status} | {dt:5.1f}s | checks={eval_res['checks']}")
        report_rows.append({"id": case["id"], "category": case["category"], "duration_s": round(dt, 2), **eval_res})

    total_s = time.perf_counter() - t_start
    summary = {
        "adapter": None if args.base_only else str(adapter_path),
        "passed": passed_count,
        "total": len(cases),
        "pass_rate_pct": round(100.0 * passed_count / len(cases), 1),
        "total_duration_s": round(total_s, 1),
        "results": report_rows,
    }

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    json_path = OUT_DIR / "eval_report.json"
    md_path = OUT_DIR / "eval_report.md"
    json_path.write_text(json.dumps(summary, indent=2, ensure_ascii=False), encoding="utf-8")

    md_lines = [
        "# Frame — Raport Rozszerzonych Testów Modelu (Etap 6)",
        "",
        f"- **Wynik:** **{passed_count} / {len(cases)}** ({summary['pass_rate_pct']}%)",
        f"- **Czas całkowity:** {summary['total_duration_s']} s",
        f"- **Adapter:** `{summary['adapter']}`",
        "",
    ]
    for r in report_rows:
        md_lines.append(f"## {r['id']} — {'PASS' if r['passed'] else 'FAIL'} ({r['duration_s']}s)")
        md_lines.append(f"- Checks: `{r['checks']}`")
        md_lines.append("```markdown")
        md_lines.append(r["output"][:2200])
        md_lines.append("```\n")
    md_path.write_text("\n".join(md_lines), encoding="utf-8")

    print(f"\n[EVAL DONE] {passed_count}/{len(cases)} PASS | Raport: {md_path}")
    if not args.no_push:
        git_commit_and_push(adapter_path, md_path, json_path)
    if args.shutdown:
        print("[AUTO-SHUTDOWN] Komputer wyłączy się za 60 sekund (anuluj: shutdown /a).")
        subprocess.run(["shutdown", "/s", "/t", "60"], check=False)


if __name__ == "__main__":
    main()
