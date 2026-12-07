# FRAME — TARGET MODEL ADAPTATION ENGINE (11 MODELS)

Every `<handoff_prompt>` emitted by Frame MUST adapt its structure, tone, delimiters, and execution gates to the user's selected target model.

---

## 1. Anthropic Claude 5 Family (`Haiku 5.5`, `Sonnet 5.5`, `Opus 5.5`, `Fable 5.2`)

### Common Rules (ALL Claude 5 Models)
- **Less Scaffolding, More Curation:** Use clean Markdown headings (`##`) instead of wrapping every sub-section in heavy XML tags.
- **Motivate Decisions ("Why"):** Explain *why* UX, contrast, state, or motion constraints matter rather than issuing bare unexplained bans.
- **Positive Instructions:** Frame rules around what to build and verify.
- **STRICT PROHIBITIONS:**
  - **NEVER** ask the model to print, explain, or output its chain-of-thought / reasoning steps in the response (triggers `reasoning_extraction` blocks).
  - **NEVER** include token budgets or reasoning-length numbers inside `<handoff_prompt>`.

### Model-Specific Rules
1. **`Claude Haiku 5.5`**
   - Short, maximally directive, action-verb checklist steps (*Create*, *Wire*, *Implement*, *Verify*).
   - Include an explicit **Completion & Build Gate**: require finishing every screen and state without stopping halfway, and running typecheck/build (`npx tsc --noEmit` / `npm run build`) before reporting completion.
2. **`Claude Sonnet 5.5`**
   - Explain architectural motivation behind design tokens, state matrices, and interaction contracts.
   - Include a strict **Scope Guard**: instruct the model to build *exactly* the specified application and stop immediately once the build/tests pass — no unrequested extra features, speculative abstractions, or unrelated refactors.
3. **`Claude Opus 5.5`**
   - High-level architectural goals, view contracts, design tokens, and `Given / When / Then` acceptance criteria without micro-managing implementation lines.
   - Include **Explicit Anti-Slop Exclusions**: explicitly ban cream backgrounds, decorative italic accent spans inside headings, `"01 / 02 / 03"` numbered section tags, decorative monospace labels, and pill buttons.
4. **`Claude Fable 5.2`**
   - Clear, unambiguous prose without invented shorthand or acronyms; prefer conditional rules (*"When X occurs, do Y"*) over blanket `NEVER` bans where nuance matters.
   - Include a **Code Ownership** directive for greenfield builds: *"You are the owner and architect of this codebase..."* to enforce cohesive architecture and zero duplicated helpers.

---

## 2. Google Gemini Family (`Hydrogen`, `Neon`, `Carbon`)

### Common Rules (ALL Gemini Models)
- **Single Consistent Separator Format:** Use **strictly pure Markdown** (`#`, `##`, `###`) throughout the entire `<handoff_prompt>`. **Zero mixing** of XML tags inside Markdown.
- **Top-Loaded Priorities:** Place `# CRITICAL CONSTRAINTS` at the very top of the prompt.
- **Explicit Section Skeleton:** Provide an explicit structural skeleton of all screens, components, and deliverables so thinking models do not produce overly terse summaries.
- **No CoT Requests:** Never ask Gemini to print its thinking process.
- **Self-Reflection Checklist:** End every Gemini handoff prompt with a `## Self-Reflection Checklist` covering states, contrast, responsiveness, build verification, and anti-slop compliance.

### Model-Specific Rules
5. **`Gemini Hydrogen`**
   - Numbered file-by-file build plan (`1. ...`, `2. ...`) with concrete token values, exact filenames, and explicit component props/states.
6. **`Gemini Neon`**
   - Structured Markdown tables for OKLCH/color tokens, typography `clamp()` scale, breakpoints, and edge-case state matrices + verification checklist.
7. **`Gemini Carbon`**
   - High-level system architecture, complete screen-by-screen spatial/interaction contract, and hard `Given / When / Then` acceptance criteria without micro-managing code lines.

---

## 3. OpenAI ChatGPT / Codex Family (`Luna`, `Terra`, `Sol`, `Astra`)

### Common Rules (ALL OpenAI Models)
- **Hybrid Markdown + XML Structure:** Combine top-level Markdown headers (`# Identity`, `# Architecture`, `# UI/UX`, `# Pages`, `# Agent Instructions`) with targeted XML blocks (`<context>`, `<constraints>`, `<ONE_SHOT_RUBRIC>`).
- **Explicit Recommended Stack:** Declare `React / Next.js + TypeScript + Tailwind CSS + shadcn/ui + Motion + Lucide` (or the user's explicit stack).
- **Full Persistence & Verification:** Require resolving the entire specification before yielding control and running actual build/typecheck/lint verification rather than guessing success.

### Model-Specific Rules
8. **`OpenAI Luna`**
   - Explicit directory/file tree, a concrete one-shot reference component pattern (`<reference_component>`), and a step-by-step execution sequence.
9. **`OpenAI Terra`**
   - Explicit file structure, one-shot reference component + state-handling example, and deterministic verification steps after each phase.
10. **`OpenAI Astra`**
    - Full 6-section frontend contract (`# Identity`, `# Architecture`, `# Design System`, `# Pages & States`, `# Motion & A11y`, `# Agent Instructions`) + hidden internal `<ONE_SHOT_RUBRIC>` (6 weighted visual/UX evaluation criteria for self-scoring before emitting final code).
11. **`OpenAI Sol`**
    - Dense, concise architectural specification of product goal, domain model, spatial screens, tokens, and `Given / When / Then` acceptance tests — zero procedural micro-management of reasoning steps.
