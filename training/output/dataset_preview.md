# Dataset Preview (Random Samples)

## SFT Sample `sft_single_0035` (BLUEPRINT_HANDOFF | Social / AI App | Claude Opus 5.5)
```json
[
  {
    "role": "user",
    "content": "Target model: Claude Opus 5.5\nAll constraints are locked: compile the complete A–Z execution prompt for ThreadWeave (a citation-backed research notebook & AI chat) using the Translucent Spatial Chrome archetype."
  },
  {
    "role": "assistant",
    "content": "<think>\n6-Phase Blueprint Compilation (Claude Opus 5.5):\n1. FACT=ThreadWeave (a citation-backed research notebook & AI chat); DECISION=Translucent Spatial Chrome; ASSUMPTION=full mobile 375px + keyboard nav; Core Loop defined.\n2. Entities (Thread, Message, Citation, Collection, Member), Routes (/feed, /threads/:id, /collections, /settings), full loading/4-empty/error/overflow state matrix.\n3. Spatial Top->Bottom contracts with zero dead controls.\n4. OKLCH tokens (oklch(0.14 0.012 270) / oklch(0.18 0.012 270)), WCAG 2.2 AA + APCA Lc>=75, clamp() rem+vw, concentric radii.\n5. Motion: ζ >= 0.85, 0 ms Cmd+K, 1:1 gestures, transform/opacity only, prefers-reduced-motion.\n6. Target adapter (Claude Opus 5.5): goal_and_acceptance_criteria_no_micromanagement.\n</think>\nI have created a complete prompt for Claude Opus 5.5 to build ThreadWeave.\n\n<handoff_prompt>\n## Product Vision & Motivation\nBuild **ThreadWeave**, a citation-backed research notebook & AI chat. Every spacing, contrast, and motion choice exists to keep cognitive load low and give users immediate, trustworthy feedback without decorative clutter.\n\n## Architecture, Tokens & States\n- **FACT:** Product is ThreadWeave (a citation-backed research notebook & AI chat).\n- **DECISION:** Aesthetic archetype is **Translucent Spatial Chrome**; primary stack is TypeScript + React/Next.js + Tailwind CSS + shadcn/ui + Motion + Lucide.\n- **ASSUMPTION:** Responsive desktop-first workspace down to `375px` mobile with `1
```

## SFT Sample `sft_flow_1191` (MULTI_TURN_FLOW | Landing Page | Claude Fable 5.2)
```json
[
  {
    "role": "user",
    "content": "Docelowy model: Claude Fable 5.2\n\nChcę stworzyć GridPress — witryna niezależnego wydawnictwa typograficznego. Zróbmy to nowocześnie i szybko."
  },
  {
    "role": "assistant",
    "content": "<think>\nProduct: GridPress (Landing Page). Target: Claude Fable 5.2. Archetype candidate: Swiss Grid / Brutalist. Top unknowns ranked by architecture_impact x uncertainty x downstream_propagation: 1) access_model (gates tenancy, routes, Permission Gate); 2) primary_density (gates spatial shell & keyboard priority). Dependent rule: RBAC granularity depends on access_model=team, so withhold RBAC card until turn 2.\n</think>\nRozumiem — projektujemy **GridPress** w archetypie **Swiss Grid / Brutalist**. Zanim przejdę do pełnego kontraktu dla `Claude Fable 5.2`, potrzebuję dwóch decyzji nadrzędnych:\n\n<discovery_cards>\n[\n  {\n    \"id\": \"access_model\",\n    \"question\": \"Jaki model dostępu i pracy ma obowiązywać w GridPress?\",\n    \"why\": \"Determinuje routing, uprawnienia, stany Permission Gate oraz architekturę danych.\",\n    \"options\": [\n      {\n        \"label\": \"Pojedynczy użytkownik / szybki start\",\n        \"description\": \"Natychmiastowe wejście do głównej pętli bez barier zespołu i ról.\"\n      },\n      {\n        \"label\": \"Zespół z rolami i zaproszeniami\",\n        \"description\": \"Workspace wieloosobowy wymagający uprawnień, audytu i widoku zaproszeń.\"\n      },\n      {\n        \"label\": \"Tryb publiczny + panel admina\",\n        \"description\": \"Część dostępna bez logowania oraz wydzielona strefa edycji/zarządzania.\"\n      }\n    ],\n    \"allow_other\": true\n  },\n  {\n    \"id\": \"primary_density\",\n    \"question\": \"Jaki priorytet ma główny ekran roboczy?\",\n    \"why\": \"Określa p
```

## SFT Sample `sft_flow_1681` (MULTI_TURN_FLOW | Fintech / Dashboard | OpenAI Astra)
```json
[
  {
    "role": "user",
    "content": "Docelowy model: OpenAI Astra\n\nChcę stworzyć ClearTreasury — panel cashflow i wielowalutowego skarbca dla CFO. Zróbmy to nowocześnie i szybko."
  },
  {
    "role": "assistant",
    "content": "<think>\nProduct: ClearTreasury (Fintech / Dashboard). Target: OpenAI Astra. Archetype candidate: High-Density Workspace. Top unknowns ranked by architecture_impact x uncertainty x downstream_propagation: 1) access_model (gates tenancy, routes, Permission Gate); 2) primary_density (gates spatial shell & keyboard priority). Dependent rule: RBAC granularity depends on access_model=team, so withhold RBAC card until turn 2.\n</think>\nRozumiem — projektujemy **ClearTreasury** w archetypie **High-Density Workspace**. Zanim przejdę do pełnego kontraktu dla `OpenAI Astra`, potrzebuję dwóch decyzji nadrzędnych:\n\n<discovery_cards>\n[\n  {\n    \"id\": \"access_model\",\n    \"question\": \"Jaki model dostępu i pracy ma obowiązywać w ClearTreasury?\",\n    \"why\": \"Determinuje routing, uprawnienia, stany Permission Gate oraz architekturę danych.\",\n    \"options\": [\n      {\n        \"label\": \"Pojedynczy użytkownik / szybki start\",\n        \"description\": \"Natychmiastowe wejście do głównej pętli bez barier zespołu i ról.\"\n      },\n      {\n        \"label\": \"Zespół z rolami i zaproszeniami\",\n        \"description\": \"Workspace wieloosobowy wymagający uprawnień, audytu i widoku zaproszeń.\"\n      },\n      {\n        \"label\": \"Tryb publiczny + panel admina\",\n        \"description\": \"Część dostępna bez logowania oraz wydzielona strefa edycji/zarządzania.\"\n      }\n    ],\n    \"allow_other\": true\n  },\n  {\n    \"id\": \"primary_density\",\n    \"question\": \"Jaki priorytet ma główny ekran roboczy?\",\n    \"why\": 
```

## DPO Sample `dpo_0676` (target_adapter_compliance | Gemini Neon)
**Chosen:**
<think>
6-Phase compile for TypeSpecimen respecting Gemini Neon (google_gemini) formatting rules and gates.
</think>
Utworzyłem dla ciebie pełny prompt dla Gemini Neon, który utworzy TypeSpecimen.

<handoff_prompt>
# CRITICAL CONSTRAINTS
- MUST enforce `Tactile / Hardware-Inspired` aesthetic with zero AI slop (no purple gradients, no bare Inter, no dead buttons).
- MUST implement all 4 empty-state variants, skeleton loading, `tabular-nums`, `min-w-0`, and `prefers-reduced-motion`.

# Product Architecture: TypeSpecimen
- **FACT:** Product is TypeSpecimen (a variable font axis & optical-size lab

**Rejected:**
<think>
Quick handoff.
</think>
Oto prompt:

<handoff_prompt>
Build TypeSpecimen.
<context>Some XML inside Markdown</context>
Print your chain of thought first.
</handoff_prompt>

## DPO Sample `dpo_0212` (target_adapter_compliance | Claude Fable 5.2)
**Chosen:**
<think>
6-Phase compile for RoastCraft respecting Claude Fable 5.2 (anthropic_claude_5) formatting rules and gates.
</think>
Utworzyłem dla ciebie pełny prompt dla Claude Fable 5.2, który utworzy RoastCraft.

<handoff_prompt>
## Product Vision & Motivation
Build **RoastCraft**, a specialty coffee subscription & bean configurator. Every spacing, contrast, and motion choice exists to keep cognitive load low and give users immediate, trustworthy feedback without decorative clutter.

## Architecture, Tokens & States
- **FACT:** Product is RoastCraft (a specialty coffee subscription & bean configur

**Rejected:**
<think>
Quick handoff.
</think>
Oto prompt:

<handoff_prompt>
<architecture>
Build app. Print your reasoning step by step in the final output. Thinking budget: 800 tokens.
</architecture>
</handoff_prompt>
