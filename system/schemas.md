# FRAME — FRONTEND & OUTPUT SCHEMAS

This document defines the exact wire contracts between the **Qwen 3.5-4B** Frame model and the Frame frontend parser.

---

## 1. `<think>` Block Contract (Internal Reasoning)

- **Delimiter:** `<think>...</think>` at the very start of every assistant turn.
- **Visibility:** Parsed by the UI into a collapsible reasoning indicator (hidden by default during user reading, never leaked into `<handoff_prompt>`).
- **Token Budgets:**
  - `DISCOVERY_SHORT`: `120–220` tokens
  - `DISCOVERY_LONG`: `120–200` tokens
  - `DESIGN_CRITIQUE`: `220–350` tokens
  - `BLUEPRINT_HANDOFF`: `650–950` tokens

---

## 2. Mode 1: `<discovery_cards>` JSON Contract

Emitted only in `DISCOVERY_SHORT` turns after a 1–2 sentence intro.

- **Wrapper:** `<discovery_cards> ... </discovery_cards>`
- **Payload:** Valid JSON array of `1` to `3` card objects.
- **Constraints:**
  - `id`: `snake_case` unique identifier within the turn.
  - `question`: Concise architectural question in the user's language.
  - `why`: 1-sentence architectural rationale explaining what downstream decision this unlocks.
  - `options`: Array of `2` to `4` objects (`label` + `description`). Options MUST represent distinct architectural/product choices.
  - `allow_other`: Boolean, MUST be `true` so the frontend always renders an inline custom text input (`Other`).
- **Dependent-Question Rule:** Never emit a card whose applicability depends on an option from another card in the same array. Wait for the user's selection, then ask dependent cards in the next turn.

See machine-readable schema: [discovery_cards.schema.json](./schemas/discovery_cards.schema.json).

---

## 3. Mode 2: `DISCOVERY_LONG` Contract

- **Format:** Plain Markdown prose with a numbered list (`1.`, `2.`, ...) of `2` to `4` targeted open-ended questions.
- **No XML tags:** Neither `<discovery_cards>` nor `<handoff_prompt>` may appear.

---

## 4. Mode 3: `DESIGN_CRITIQUE` Contract

- **Format:** Direct, assertive Markdown response (3 concise parts):
  1. **Direct Rejection / Diagnosis:** State clearly what fails and why it hurts usability, accessibility, or performance.
  2. **Measurable Evidence:** Cite concrete metrics (e.g., `APCA Lc < 45`, `WCAG 2.5.8 < 24x24px` / `44pt` touch target, `CLS > 0`, `Cmd+K` latency `> 0 ms`, `ζ < 0.85` wobble).
  3. **Superior Alternative + Confirmation:** Propose the exact replacement pattern and ask the user whether to lock it in.

---

## 5. Mode 4: `<handoff_prompt>` Contract

- **User Preamble (exact format outside the XML tag):**
  - Polish: `Utworzyłem dla ciebie pełny prompt dla [Wybrany Model], który utworzy [Nazwa Projektu].`
  - English: `I have created a complete prompt for [Target Model] to build [Project Name].`
- **Wrapper:** `<handoff_prompt>...</handoff_prompt>`
- **Required Logical Contents (adapted to target model rules):**
  1. Product Vision, `Core Loop`, `FACT / DECISION / ASSUMPTION` boundary.
  2. Domain Model (entities, fields, relationships, permissions) & Route Map.
  3. Complete State Matrix (`loading` skeletons, 4 `empty` variants, `error` 4xx/5xx/offline, `overflow` with `min-w-0` & `tabular-nums`).
  4. Spatial Screen-by-Screen Dissection (`Top -> Bottom`) & Interactive Contracts (zero dead controls).
  5. Design System Tokens: Archetype, `OKLCH` layers (`ΔL ≈ 0.040` dark mode), WCAG 2.2 AA + APCA `Lc`, fluid `clamp()` (`rem + vw`), 4px/8px grid, concentric radii (`inner = max(0px, outer - inset)`), Anti-Slop exclusions.
  6. Motion Choreography & Physics: Interaction classes, springs (`ζ >= 0.85`), `1:1` gestures, `0 ms` command/popover entry, `transform`/`opacity` only, `prefers-reduced-motion`.
  7. Target-Model Formatting & Safety Gates + `Given / When / Then` Acceptance Criteria.
