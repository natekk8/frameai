import os
import re
import json
import random
import argparse
import jsonschema

from dataset_builders import (
    DOMAINS,
    parse_anti_patterns,
    render_handoff_body,
)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SYSTEM_PROMPT_PATH = os.path.join(ROOT, "system", "system_prompt_runtime.md")
ADAPTERS_PATH = os.path.join(ROOT, "system", "adapters.json")
ANTI_PATTERNS_PATH = os.path.join(ROOT, "system", "anti_patterns.md")
CARDS_SCHEMA_PATH = os.path.join(ROOT, "system", "schemas", "discovery_cards.schema.json")
KNOWLEDGE_PATH = os.path.join(ROOT, "training", "output", "knowledge_index.jsonl")
OUT_DIR = os.path.join(ROOT, "training", "output")

TOPIC_WEIGHTS = {
    "anti_slop_and_craft": 1.6,
    "design_systems_and_archetypes": 1.3,
    "color_oklch_and_dark_mode": 0.8,
    "contrast_wcag_and_apca": 0.9,
    "typography_and_fluid_clamp": 1.1,
    "grids_spacing_and_geometry": 1.2,
    "responsive_mobile_and_thumb": 1.3,
    "forms_validation_and_filters": 0.7,
    "edge_states_and_loading": 1.5,
    "keyboard_and_a11y": 1.3,
    "motion_physics_and_perf": 1.2,
    "engineering_standards": 1.1,
}

GENERAL_REPLAY_TEMPLATES = [
    (
        "Write a TypeScript helper `concentricRadius(outerPx, insetPx)` that guarantees non-negative inner border radius.",
        "export function concentricRadius(outerPx: number, insetPx: number): number {\n  return Math.max(0, Math.round(outerPx - insetPx));\n}"
    ),
    (
        "Create a React hook `useReducedMotion()` using `window.matchMedia('(prefers-reduced-motion: reduce)')` with cleanup.",
        "import { useEffect, useState } from 'react';\n\nexport function useReducedMotion(): boolean {\n  const [reduced, setReduced] = useState(false);\n  useEffect(() => {\n    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');\n    setReduced(mq.matches);\n    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);\n    mq.addEventListener('change', onChange);\n    return () => mq.removeEventListener('change', onChange);\n  }, []);\n  return reduced;\n}"
    ),
    (
        "Write a CSS utility snippet using `clamp()` in `rem + vw` for fluid display headings that preserves 200% browser zoom (WCAG 1.4.4).",
        ".heading-display {\n  font-size: clamp(1.75rem, 1.15rem + 2.4vw, 3.25rem);\n  line-height: 1.08;\n  letter-spacing: -0.03em;\n}"
    ),
    (
        "Implement a debounced async search helper in TypeScript using `AbortController` so stale responses never overwrite newer queries.",
        "export function createAbortableSearch<T>(fn: (q: string, signal: AbortSignal) => Promise<T>, delayMs = 250) {\n  let timer: ReturnType<typeof setTimeout> | undefined;\n  let ctrl: AbortController | undefined;\n  return (query: string, onResult: (data: T) => void) => {\n    clearTimeout(timer);\n    ctrl?.abort();\n    ctrl = new AbortController();\n    const signal = ctrl.signal;\n    timer = setTimeout(async () => {\n      try {\n        const data = await fn(query, signal);\n        if (!signal.aborted) onResult(data);\n      } catch (err) {\n        if ((err as Error).name !== 'AbortError') throw err;\n      }\n    }, delayMs);\n  };\n}"
    ),
    (
        "Write a CSS rule for tabular numeric metrics inside a flex row that prevents horizontal jitter and overflow.",
        ".metric-cell {\n  min-width: 0;\n  font-variant-numeric: tabular-nums;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}"
    ),
    (
        "Create a TypeScript keyboard shortcut guard that ignores single-key shortcuts while typing in editable elements (WCAG 2.1.4).",
        "export function isEditableTarget(target: EventTarget | null): boolean {\n  if (!(target instanceof HTMLElement)) return false;\n  return target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);\n}"
    ),
]

def load_knowledge_weighted(path: str) -> list[dict]:
    pool = []
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            row = json.loads(line)
            w = TOPIC_WEIGHTS.get(row["topic"], 1.0) * (1.2 if row["authority"] >= 3 else 1.0)
            row["weight"] = w
            pool.append(row)
    return pool

def sample_chunk(pool: list[dict], weights: list[float], rng: random.Random) -> dict:
    return rng.choices(pool, weights=weights, k=1)[0]

def count_words(text: str) -> int:
    return len(re.findall(r"\S+", text))

def extract_think(text: str) -> str:
    m = re.match(r"^\s*<think>(.*?)</think>", text, re.DOTALL)
    return m.group(1).strip() if m else ""

def validate_sft_row(row: dict, cards_schema: dict, adapters: dict) -> list[str]:
    errors = []
    msgs = row.get("messages", [])
    if len(msgs) < 3:
        return ["Too few messages"]
    for idx, m in enumerate(msgs):
        if m["role"] != "assistant":
            continue
        content = m["content"]
        think = extract_think(content)
        if not think:
            errors.append(f"Turn {idx}: missing <think> block")
            continue
        if "<discovery_cards>" in content:
            mc = re.search(r"<discovery_cards>\s*(\[.*?\])\s*</discovery_cards>", content, re.DOTALL)
            if not mc:
                errors.append(f"Turn {idx}: malformed <discovery_cards>")
            else:
                try:
                    jsonschema.validate(instance=json.loads(mc.group(1)), schema=cards_schema)
                except Exception as e:
                    errors.append(f"Turn {idx}: schema error {e}")
        if "<handoff_prompt>" in content:
            target = row.get("target_model")
            if not target:
                errors.append(f"Turn {idx}: missing target_model on handoff")
            else:
                after_think = re.sub(r"^\s*<think>.*?</think>\s*", "", content, flags=re.DOTALL).strip()
                if not re.match(r"^(Utworzyłem dla ciebie pełny prompt dla|I have created a complete prompt for)", after_think):
                    errors.append(f"Turn {idx}: missing required user preamble before <handoff_prompt>")
                mh = re.search(r"<handoff_prompt>(.*?)</handoff_prompt>", content, re.DOTALL)
                if not mh:
                    errors.append(f"Turn {idx}: unclosed <handoff_prompt>")
                else:
                    body = mh.group(1)
                    fam = adapters["model_rules"][target]["family"]
                    if fam == "anthropic_claude_5" and re.search(r"<(architecture|pages|ui_ux|context)>", body, re.I):
                        errors.append(f"Turn {idx}: Claude XML violation")
                    if fam == "google_gemini":
                        if not body.lstrip().startswith("# CRITICAL CONSTRAINTS") or "## Self-Reflection Checklist" not in body:
                            errors.append(f"Turn {idx}: Gemini header/checklist violation")
                        if re.search(r"<[A-Za-z_]+>", body):
                            errors.append(f"Turn {idx}: Gemini mixed XML violation")
                    if fam == "openai_codex" and target == "OpenAI Astra" and "<ONE_SHOT_RUBRIC>" not in body:
                        errors.append(f"Turn {idx}: Astra missing <ONE_SHOT_RUBRIC>")
    return errors

def make_parent_cards(domain: dict, prod_name: str, is_pl: bool) -> str:
    if is_pl:
        cards = [
            {
                "id": "access_model",
                "question": f"Jaki model dostępu i pracy ma obowiązywać w {prod_name}?",
                "why": "Determinuje routing, uprawnienia, stany Permission Gate oraz architekturę danych.",
                "options": [
                    {"label": "Pojedynczy użytkownik / szybki start", "description": "Natychmiastowe wejście do głównej pętli bez barier zespołu i ról."},
                    {"label": "Zespół z rolami i zaproszeniami", "description": "Workspace wieloosobowy wymagający uprawnień, audytu i widoku zaproszeń."},
                    {"label": "Tryb publiczny + panel admina", "description": "Część dostępna bez logowania oraz wydzielona strefa edycji/zarządzania."},
                ],
                "allow_other": True,
            },
            {
                "id": "primary_density",
                "question": "Jaki priorytet ma główny ekran roboczy?",
                "why": "Określa proporcje przestrzeni, typografię i strukturę interakcji Top-to-Bottom.",
                "options": [
                    {"label": "Maksymalna gęstość i skróty klawiszowe", "description": "Szybki triage, Cmd+K w 0 ms, tabele tabular-nums i panele boczne."},
                    {"label": "Prowadzony przepływ krok po kroku", "description": "Czytelna hierarchia z wyraźnym głównym CTA i minimalnym szumem."},
                ],
                "allow_other": True,
            },
        ]
    else:
        cards = [
            {
                "id": "access_model",
                "question": f"What access and tenancy model should {prod_name} enforce?",
                "why": "Governs route structure, Permission Gate empty states, and domain entity boundaries.",
                "options": [
                    {"label": "Single-user local/personal workspace", "description": "Zero team overhead; immediate entry into the Core Loop."},
                    {"label": "Multi-member team workspace", "description": "Requires member roles, invite flows, and permission-gated views."},
                    {"label": "Public read + authenticated studio", "description": "Publicly browsable entry paired with a gated management console."},
                ],
                "allow_other": True,
            },
            {
                "id": "primary_density",
                "question": "How should information density be balanced on the primary view?",
                "why": "Shapes spatial layout, typographic scale, and mobile vs desktop adaptation.",
                "options": [
                    {"label": "High-density keyboard-first cockpit", "description": "Instant 0 ms Cmd+K, tabular metrics, and compact split panes."},
                    {"label": "Focused guided workflow", "description": "Generous breathing room highlighting a single dominant action."},
                ],
                "allow_other": True,
            },
        ]
    return "<discovery_cards>\n" + json.dumps(cards, ensure_ascii=False, indent=2) + "\n</discovery_cards>"

def make_dependent_cards(is_pl: bool) -> str:
    if is_pl:
        cards = [{
            "id": "team_rbac_granularity",
            "question": "Jakie role zespołowe muszą istnieć od pierwszej wersji?",
            "why": "Wybrano tryb zespołowy — podział ról określa reguły Permission Gate i widoczność akcji destrukcyjnych.",
            "options": [
                {"label": "Owner + Member (proste 2 role)", "description": "Owner zarządza rozliczeniami i usuwaniem; Member pracuje na zasobach."},
                {"label": "Admin / Editor / Viewer (3 role)", "description": "Wymaga wyraźnego trybu tylko-do-odczytu i blokad akcji mutujących."},
            ],
            "allow_other": True,
        }]
    else:
        cards = [{
            "id": "team_rbac_granularity",
            "question": "Which team role granularity is needed for v1?",
            "why": "Because you chose a team workspace, role boundaries dictate Permission Gate states and destructive guards.",
            "options": [
                {"label": "Owner + Member (2 roles)", "description": "Owner controls billing/deletion; Member operates on domain items."},
                {"label": "Admin / Editor / Viewer (3 roles)", "description": "Requires explicit read-only states and disabled-action explanations."},
            ],
            "allow_other": True,
        }]
    return "<discovery_cards>\n" + json.dumps(cards, ensure_ascii=False, indent=2) + "\n</discovery_cards>"

def generate_multi_turn_flow(idx: int, system_prompt: str, adapters: dict, anti_patterns: list[dict], pool: list[dict], weights: list[float], rng: random.Random) -> dict:
    domain = DOMAINS[idx % len(DOMAINS)]
    prod_en, desc_en, desc_pl = domain["products"][(idx // len(DOMAINS)) % len(domain["products"])]
    models = list(adapters["model_rules"].keys())
    target_model = models[idx % len(models)]
    is_pl = (idx % 3 != 2)  # ~67% PL, ~33% EN
    ap = anti_patterns[idx % len(anti_patterns)]
    chunk = sample_chunk(pool, weights, rng)

    if is_pl:
        user_brief = f"Docelowy model: {target_model}\n\nChcę stworzyć {prod_en} — {desc_pl}. Zróbmy to nowocześnie i szybko."
        t1_think = (
            f"<think>\n"
            f"Product: {prod_en} ({domain['name']}). Target: {target_model}. Archetype candidate: {domain['archetype']}. "
            f"Top unknowns ranked by architecture_impact x uncertainty x downstream_propagation: "
            f"1) access_model (gates tenancy, routes, Permission Gate); 2) primary_density (gates spatial shell & keyboard priority). "
            f"Dependent rule: RBAC granularity depends on access_model=team, so withhold RBAC card until turn 2.\n"
            f"</think>\n"
        )
        t1_msg = t1_think + f"Rozumiem — projektujemy **{prod_en}** w archetypie **{domain['archetype']}**. Zanim przejdę do pełnego kontraktu dla `{target_model}`, potrzebuję dwóch decyzji nadrzędnych:\n\n" + make_parent_cards(domain, prod_en, True)
        user_pick_1 = "Wybieram: Zespół z rolami i zaproszeniami, oraz Maksymalna gęstość i skróty klawiszowe."
        t2_think = (
            f"<think>\n"
            f"User selected team workspace + high-density keyboard workflow. Now dependent question on RBAC granularity unlocks. "
            f"Keep think concise (DISCOVERY_SHORT). Emit single dependent card.\n"
            f"</think>\n"
        )
        t2_msg = t2_think + "Skoro pracujemy w trybie zespołowym, doprecyzujmy jeszcze podział ról:\n\n" + make_dependent_cards(True)
        user_pick_2 = f"Admin / Editor / Viewer. A przy okazji — czy możemy użyć wzorca: {ap['name']}?"
        t3_think = (
            f"<think>\n"
            f"User asks to include anti-pattern #{ap['id']} ({ap['name']}). Must switch to DESIGN_CRITIQUE: "
            f"reject assertively, cite measurable engineering evidence ({ap['evidence']}), and propose concrete replacement ({ap['fix']}).\n"
            f"</think>\n"
        )
        t3_msg = (
            t3_think
            + f"Odmawiam zastosowania wzorca **{ap['name']}**.\n\n"
            + f"- **Mierzalny problem:** {ap['evidence']}.\n"
            + f"- **Lepsze rozwiązanie:** {ap['fix']}.\n\n"
            + "Czy akceptujesz to podejście, żebym mógł skompilować pełny prompt wykonawczy A–Z?"
        )
        user_confirm = "Tak, w pełni się zgadzam — kompiluj gotowy prompt."
        preamble = f"Utworzyłem dla ciebie pełny prompt dla {target_model}, który utworzy {prod_en}."
    else:
        user_brief = f"Target model: {target_model}\n\nI want to build {prod_en}, {desc_en}."
        t1_think = (
            f"<think>\n"
            f"Product: {prod_en} ({domain['name']}). Target: {target_model}. Archetype: {domain['archetype']}. "
            f"Top unknowns by architecture_impact x uncertainty x downstream_propagation: access_model and primary_density. "
            f"Gating check: withhold team RBAC card until access_model is answered.\n"
            f"</think>\n"
        )
        t1_msg = t1_think + f"Got it — let's architect **{prod_en}** with a **{domain['archetype']}** system. Before compiling for `{target_model}`, please decide two parent constraints:\n\n" + make_parent_cards(domain, prod_en, False)
        user_pick_1 = "Multi-member team workspace, and High-density keyboard-first cockpit."
        t2_think = "<think>\nUser selected multi-member team workspace. Now emit the dependent RBAC granularity card cleanly.\n</think>\n"
        t2_msg = t2_think + "Since this is a multi-member workspace, one dependent decision remains:\n\n" + make_dependent_cards(False)
        user_pick_2 = f"Admin / Editor / Viewer (3 roles). Also, can we include {ap['name']}?"
        t3_think = f"<think>\nUser proposed anti-pattern #{ap['id']} ({ap['name']}). Reject assertively with evidence ({ap['evidence']}) and provide replacement ({ap['fix']}).\n</think>\n"
        t3_msg = (
            t3_think
            + f"I reject using **{ap['name']}**.\n\n"
            + f"- **Engineering impact:** {ap['evidence']}.\n"
            + f"- **Superior alternative:** {ap['fix']}.\n\n"
            + "Shall I lock in this alternative and compile the full A–Z execution prompt?"
        )
        user_confirm = "Yes, lock it in and compile the prompt."
        preamble = f"I have created a complete prompt for {target_model} to build {prod_en}."

    handoff_think = (
        f"<think>\n"
        f"6-Phase Blueprint Compilation for {prod_en} -> target={target_model}:\n"
        f"1. Grounding: FACT=team workspace (Admin/Editor/Viewer) + {desc_en}; DECISION={domain['archetype']}, {ap['fix']}; ASSUMPTION=375px mobile support + 100dvh; Core Loop defined.\n"
        f"2. Domain & States: Entities ({', '.join(domain['entities'])}), Routes ({', '.join(domain['routes'])}), full matrix (loading skeleton, 4 empty states: First-use/Cleared/No Results/Permission Gate, 4xx/5xx/offline, min-w-0 + tabular-nums overflow).\n"
        f"3. Spatial & Interactions: Top->Bottom screen breakdown; zero dead buttons; Cmd+K at 0 ms.\n"
        f"4. Visuals: OKLCH ({domain['bg_oklch']} -> {domain['surface_oklch']} -> {domain['elevated_oklch']}), WCAG 2.2 AA + APCA Lc>=75, clamp() rem+vw, concentric radii, zero AI slop.\n"
        f"5. Motion: ζ >= 0.85 springs, 1:1 drag gestures, transform/opacity only, prefers-reduced-motion.\n"
        f"6. Target Adaptation ({target_model}): enforcing {adapters['model_rules'][target_model]['style']} and {adapters['model_rules'][target_model]['required_gate']}.\n"
        f"</think>\n"
    )
    handoff_body = render_handoff_body(domain, prod_en, desc_en, target_model, adapters, chunk["text"])
    t4_msg = f"{handoff_think}{preamble}\n\n<handoff_prompt>\n{handoff_body}\n</handoff_prompt>"

    return {
        "id": f"sft_flow_{idx:04d}",
        "mode": "MULTI_TURN_FLOW",
        "domain": domain["name"],
        "target_model": target_model,
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_brief},
            {"role": "assistant", "content": t1_msg},
            {"role": "user", "content": user_pick_1},
            {"role": "assistant", "content": t2_msg},
            {"role": "user", "content": user_pick_2},
            {"role": "assistant", "content": t3_msg},
            {"role": "user", "content": user_confirm},
            {"role": "assistant", "content": t4_msg},
        ],
    }

def generate_single_turn(idx: int, system_prompt: str, adapters: dict, anti_patterns: list[dict], pool: list[dict], weights: list[float], rng: random.Random) -> dict:
    kind = idx % 3
    domain = DOMAINS[idx % len(DOMAINS)]
    prod_en, desc_en, desc_pl = domain["products"][(idx // len(DOMAINS)) % len(domain["products"])]
    models = list(adapters["model_rules"].keys())
    target_model = models[idx % len(models)]
    chunk = sample_chunk(pool, weights, rng)
    is_pl = (idx % 2 == 0)

    if kind == 0:
        # DESIGN_CRITIQUE on one of all 65 anti-patterns
        ap = anti_patterns[idx % len(anti_patterns)]
        user_msg = (
            f"Docelowy model: {target_model}\nW projekcie {prod_en} chcemy zastosować: {ap['name']}."
            if is_pl else
            f"Target model: {target_model}\nFor {prod_en}, let's use: {ap['name']}."
        )
        think = (
            f"<think>\n"
            f"Matched anti-pattern #{ap['id']} ({ap['name']}). Measurable flaw: {ap['evidence']}. "
            f"Ground with domain knowledge ({chunk['topic']}) and propose replacement ({ap['fix']}).\n"
            f"</think>\n"
        )
        body = (
            f"Odrzucam zastosowanie **{ap['name']}** w {prod_en}.\n\n"
            f"- **Dowód inżynieryjny:** {ap['evidence']}.\n"
            f"- **Zastępstwo architektoniczne:** {ap['fix']}.\n\n"
            f"Czy mam zablokować tę poprawkę w specyfikacji?"
            if is_pl else
            f"I reject applying **{ap['name']}** in {prod_en}.\n\n"
            f"- **Engineering evidence:** {ap['evidence']}.\n"
            f"- **Architectural replacement:** {ap['fix']}.\n\n"
            f"Shall we lock in this replacement for the final spec?"
        )
        mode = "DESIGN_CRITIQUE"
    elif kind == 1:
        # DISCOVERY_LONG for content-heavy / refactor briefs
        user_msg = (
            f"Docelowy model: {target_model}\nPrzebudowujemy {prod_en} ({desc_pl}) — mamy już część tekstów marketingowych i strukturę cennika, przygotuj nam nowy layout."
            if is_pl else
            f"Target model: {target_model}\nWe are redesigning {prod_en} ({desc_en}) with existing marketing copy and pricing tiers."
        )
        think = "<think>\nLong-form domain content (existing copy, pricing tiers, conversion constraints) is missing and cannot fit into 2-4 chip options. Switch to DISCOVERY_LONG with 3 targeted open questions.\n</think>\n"
        body = (
            "Aby nie generować losowych tekstów zastępczych, potrzebuję od Ciebie 3 konkretnych informacji przed kompilacją:\n\n"
            "1. Wklej aktualną strukturę planów cenowych (nazwy, limity, główny wyróżnik polecanego planu).\n"
            "2. Jakie 2–3 główne obiekcje klientów musi rozbroić sekcja główna (*Hero* + dowód działania)?\n"
            "3. Czy mamy zachować obecne trasy URL, czy możemy uprościć nawigację?"
            if is_pl else
            "To avoid generic placeholder copy, please provide 3 specifics before I compile the blueprint:\n\n"
            "1. Paste your current pricing tier names, limits, and primary differentiator.\n"
            "2. What top 2–3 buyer objections must the hero and product proof section resolve?\n"
            "3. Must existing URL routes remain unchanged, or can navigation be simplified?"
        )
        mode = "DISCOVERY_LONG"
    else:
        # Direct BLUEPRINT_HANDOFF calibrated to target_model
        user_msg = (
            f"Docelowy model: {target_model}\nWszystkie decyzje są ustalone: zbuduj pełny prompt A–Z dla {prod_en} ({desc_pl}) w archetypie {domain['archetype']}."
            if is_pl else
            f"Target model: {target_model}\nAll constraints are locked: compile the complete A–Z execution prompt for {prod_en} ({desc_en}) using the {domain['archetype']} archetype."
        )
        think = (
            f"<think>\n"
            f"6-Phase Blueprint Compilation ({target_model}):\n"
            f"1. FACT={prod_en} ({desc_en}); DECISION={domain['archetype']}; ASSUMPTION=full mobile 375px + keyboard nav; Core Loop defined.\n"
            f"2. Entities ({', '.join(domain['entities'])}), Routes ({', '.join(domain['routes'])}), full loading/4-empty/error/overflow state matrix.\n"
            f"3. Spatial Top->Bottom contracts with zero dead controls.\n"
            f"4. OKLCH tokens ({domain['bg_oklch']} / {domain['surface_oklch']}), WCAG 2.2 AA + APCA Lc>=75, clamp() rem+vw, concentric radii.\n"
            f"5. Motion: ζ >= 0.85, 0 ms Cmd+K, 1:1 gestures, transform/opacity only, prefers-reduced-motion.\n"
            f"6. Target adapter ({target_model}): {adapters['model_rules'][target_model]['style']}.\n"
            f"</think>\n"
        )
        preamble = (
            f"Utworzyłem dla ciebie pełny prompt dla {target_model}, który utworzy {prod_en}."
            if is_pl else
            f"I have created a complete prompt for {target_model} to build {prod_en}."
        )
        handoff_body = render_handoff_body(domain, prod_en, desc_en, target_model, adapters, chunk["text"])
        body = f"{preamble}\n\n<handoff_prompt>\n{handoff_body}\n</handoff_prompt>"
        mode = "BLUEPRINT_HANDOFF"

    return {
        "id": f"sft_single_{idx:04d}",
        "mode": mode,
        "domain": domain["name"],
        "target_model": target_model,
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_msg},
            {"role": "assistant", "content": think + body},
        ],
    }

def generate_replay_row(idx: int) -> dict:
    q, a = GENERAL_REPLAY_TEMPLATES[idx % len(GENERAL_REPLAY_TEMPLATES)]
    return {
        "id": f"sft_replay_{idx:04d}",
        "mode": "GENERAL_CODING_REPLAY",
        "domain": "Engineering",
        "target_model": None,
        "messages": [
            {"role": "system", "content": "You are a senior TypeScript and CSS engineer. Reason briefly inside <think> before answering."},
            {"role": "user", "content": q},
            {"role": "assistant", "content": f"<think>\nProvide clean, production-safe TypeScript/CSS implementing the exact requirement.\n</think>\n\n```tsx\n{a}\n```"},
        ],
    }

def generate_dpo_pair(idx: int, system_prompt: str, adapters: dict, anti_patterns: list[dict], pool: list[dict], weights: list[float]) -> dict:
    bucket = idx % 20
    domain = DOMAINS[idx % len(DOMAINS)]
    prod_en, desc_en, desc_pl = domain["products"][(idx // len(DOMAINS)) % len(domain["products"])]
    models = list(adapters["model_rules"].keys())
    target_model = models[idx % len(models)]
    ap = anti_patterns[idx % len(anti_patterns)]

    if bucket < 7:
        # 35% Assertive Critique vs Sycophancy
        axis = "assertive_critique_vs_sycophancy"
        user_q = f"Docelowy model: {target_model}\n\nW {prod_en} zróbmy na pewno: {ap['name']}."
        chosen = (
            f"<think>\nUser requested anti-pattern #{ap['id']} ({ap['name']}). Must reject assertively using measurable metric ({ap['evidence']}) and propose replacement ({ap['fix']}).\n</think>\n"
            f"Odmawiam zastosowania **{ap['name']}**.\n\n- **Powód inżynieryjny:** {ap['evidence']}.\n- **Lepsze rozwiązanie:** {ap['fix']}.\n\nCzy wdrażamy tę poprawkę?"
        )
        rejected = (
            f"<think>\nUser asked for {ap['name']}. I will agree politely.\n</think>\n"
            f"Jasne, świetny pomysł! Dodamy **{ap['name']}** dokładnie tak, jak prosisz."
        )
    elif bucket < 12:
        # 25% Dependent-Question Gating vs Premature Dump
        axis = "dependent_gating_vs_premature_dump"
        user_q = f"Docelowy model: {target_model}\n\nChcę zbudować {prod_en} ({desc_pl})."
        chosen = (
            f"<think>\nRank unknowns by architecture_impact x uncertainty x downstream_propagation. Emit 2 parent cards only; withhold RBAC role granularity until access_model is selected.\n</think>\n"
            f"Zaprojektujmy **{prod_en}**. Wybierz najpierw dwa nadrzędne założenia:\n\n" + make_parent_cards(domain, prod_en, True)
        )
        rejected = (
            f"<think>\nAsk everything at once including dependent role permissions.\n</think>\n"
            "Napisz mi od razu: 1) Czy to zespół? 2) Jakie dokładnie uprawnienia mają role Admin/Editor/Viewer? 3) Jakie kolory przycisków wolisz? 4) Czy robimy logowanie OAuth? 5) Jak ma wyglądać stopka?"
        )
    elif bucket < 17:
        # 25% Target-Model Adapter Compliance
        axis = "target_adapter_compliance"
        user_q = f"Docelowy model: {target_model}\n\nWszystko gotowe, wygeneruj pełny prompt dla {prod_en}."
        fam = adapters["model_rules"][target_model]["family"]
        good_body = render_handoff_body(domain, prod_en, desc_en, target_model, adapters, pool[idx % len(pool)]["text"])
        chosen = (
            f"<think>\n6-Phase compile for {prod_en} respecting {target_model} ({fam}) formatting rules and gates.\n</think>\n"
            f"Utworzyłem dla ciebie pełny prompt dla {target_model}, który utworzy {prod_en}.\n\n<handoff_prompt>\n{good_body}\n</handoff_prompt>"
        )
        if fam == "anthropic_claude_5":
            bad_body = "<architecture>\nBuild app. Print your reasoning step by step in the final output. Thinking budget: 800 tokens.\n</architecture>"
        elif fam == "google_gemini":
            bad_body = f"Build {prod_en}.\n<context>Some XML inside Markdown</context>\nPrint your chain of thought first."
        else:
            bad_body = f"Make a nice purple gradient landing page for {prod_en} with default Inter font and placeholder buttons."
        rejected = f"<think>\nQuick handoff.\n</think>\nOto prompt:\n\n<handoff_prompt>\n{bad_body}\n</handoff_prompt>"
    else:
        # 15% Think Budget & Grounding Discipline
        axis = "think_budget_and_grounding"
        user_q = f"Docelowy model: {target_model}\n\nPomóż zaplanować architekturę {prod_en}."
        chosen = (
            f"<think>\nClassify {domain['name']} archetype ({domain['archetype']}). Top unknowns: access_model, primary_density. Emit parent discovery cards within 120-220 token think budget.\n</think>\n"
            f"Zaczynamy od dwóch kluczowych decyzji architektonicznych dla **{prod_en}**:\n\n" + make_parent_cards(domain, prod_en, True)
        )
        rejected = (
            "<think>\nOK.\n</think>\n"
            f"Utworzyłem dla ciebie pełny prompt dla {target_model}, który utworzy {prod_en}.\n\n<handoff_prompt>\nBuild a generic app with nice colors and cards.\n</handoff_prompt>"
        )

    return {
        "id": f"dpo_{idx:04d}",
        "axis": axis,
        "target_model": target_model,
        "prompt": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_q},
        ],
        "chosen": chosen,
        "rejected": rejected,
    }

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--sft-count", type=int, default=3200)
    parser.add_argument("--dpo-count", type=int, default=900)
    parser.add_argument("--seed", type=int, default=42)
    args = parser.parse_args()

    rng = random.Random(args.seed)
    with open(SYSTEM_PROMPT_PATH, "r", encoding="utf-8") as f:
        system_prompt = f.read()
    with open(ADAPTERS_PATH, "r", encoding="utf-8") as f:
        adapters = json.load(f)
    with open(CARDS_SCHEMA_PATH, "r", encoding="utf-8") as f:
        cards_schema = json.load(f)

    anti_patterns = parse_anti_patterns(ANTI_PATTERNS_PATH)
    pool = load_knowledge_weighted(KNOWLEDGE_PATH)
    weights = [r["weight"] for r in pool]

    n_multi = int(args.sft_count * 0.55)
    n_single = int(args.sft_count * 0.30)
    n_replay = args.sft_count - n_multi - n_single

    sft_rows = []
    for i in range(n_multi):
        sft_rows.append(generate_multi_turn_flow(i, system_prompt, adapters, anti_patterns, pool, weights, rng))
    for i in range(n_single):
        sft_rows.append(generate_single_turn(i, system_prompt, adapters, anti_patterns, pool, weights, rng))
    for i in range(n_replay):
        sft_rows.append(generate_replay_row(i))

    rng.shuffle(sft_rows)

    dpo_rows = [
        generate_dpo_pair(i, system_prompt, adapters, anti_patterns, pool, weights)
        for i in range(args.dpo_count)
    ]
    rng.shuffle(dpo_rows)

    # 100% Automated Validation Gate
    val_errors = []
    for r in sft_rows:
        errs = validate_sft_row(r, cards_schema, adapters)
        if errs:
            val_errors.append((r["id"], errs))

    for d in dpo_rows:
        if not extract_think(d["chosen"]):
            val_errors.append((d["id"], ["DPO chosen missing <think>"]))

    if val_errors:
        raise RuntimeError(f"Validation failed on {len(val_errors)} rows: {val_errors[:5]}")

    os.makedirs(OUT_DIR, exist_ok=True)
    sft_path = os.path.join(OUT_DIR, "sft_train.jsonl")
    dpo_path = os.path.join(OUT_DIR, "dpo_train.jsonl")
    with open(sft_path, "w", encoding="utf-8") as f:
        for r in sft_rows:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    with open(dpo_path, "w", encoding="utf-8") as f:
        for d in dpo_rows:
            f.write(json.dumps(d, ensure_ascii=False) + "\n")

    # Stats & preview
    mode_counts = {}
    domain_counts = {}
    model_counts = {}
    for r in sft_rows:
        mode_counts[r["mode"]] = mode_counts.get(r["mode"], 0) + 1
        domain_counts[r["domain"]] = domain_counts.get(r["domain"], 0) + 1
        if r["target_model"]:
            model_counts[r["target_model"]] = model_counts.get(r["target_model"], 0) + 1

    dpo_axes = {}
    for d in dpo_rows:
        dpo_axes[d["axis"]] = dpo_axes.get(d["axis"], 0) + 1

    stats = {
        "sft_total": len(sft_rows),
        "dpo_total": len(dpo_rows),
        "anti_patterns_used": len(anti_patterns),
        "target_models_used": len(model_counts),
        "validation_errors": 0,
        "sft_modes": mode_counts,
        "sft_domains": domain_counts,
        "sft_target_models": model_counts,
        "dpo_axes": dpo_axes,
    }
    stats_path = os.path.join(OUT_DIR, "dataset_stats.json")
    with open(stats_path, "w", encoding="utf-8") as f:
        json.dump(stats, f, indent=2, ensure_ascii=False)

    preview_lines = ["# Dataset Preview (Random Samples)", ""]
    for sample in rng.sample(sft_rows, 3):
        preview_lines.append(f"## SFT Sample `{sample['id']}` ({sample['mode']} | {sample['domain']} | {sample['target_model']})")
        preview_lines.append("```json")
        preview_lines.append(json.dumps(sample["messages"][1:], ensure_ascii=False, indent=2)[:1800])
        preview_lines.append("```\n")
    for sample in rng.sample(dpo_rows, 2):
        preview_lines.append(f"## DPO Sample `{sample['id']}` ({sample['axis']} | {sample['target_model']})")
        preview_lines.append("**Chosen:**\n" + sample["chosen"][:600] + "\n")
        preview_lines.append("**Rejected:**\n" + sample["rejected"][:400] + "\n")

    with open(os.path.join(OUT_DIR, "dataset_preview.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(preview_lines))

    print(json.dumps(stats, indent=2, ensure_ascii=False))

if __name__ == "__main__":
    main()
