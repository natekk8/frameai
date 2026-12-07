import type { ChatModelAdapter, ThreadMessage } from '@assistant-ui/react'
import { getTargetModel } from './adapters'

export type PromptMode = 'auto' | 'discovery' | 'critique' | 'blueprint'

interface AdapterConfigRef {
  getTargetModelId: () => string
  getPromptMode: () => PromptMode
}

function getFirstUserText(messages: readonly ThreadMessage[]): string {
  for (let i = 0; i < messages.length; i++) {
    const msg = messages[i]
    if (msg.role === 'user') {
      return msg.content
        .filter((p): p is { type: 'text'; text: string } => p.type === 'text')
        .map((p) => p.text)
        .join('\n')
        .trim()
    }
  }
  return ''
}

function getLastUserText(messages: readonly ThreadMessage[]): string {
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i]
    if (msg.role === 'user') {
      return msg.content
        .filter((p): p is { type: 'text'; text: string } => p.type === 'text')
        .map((p) => p.text)
        .join('\n')
        .trim()
    }
  }
  return ''
}

function extractProjectName(prompt: string): string {
  const cleaned = prompt
    .replace(/^(design|build|create|frame|architect|compile|make|help me frame)\s+(a|an|the)?\s*/i, '')
    .split(/[.,\n]/)[0]
    .trim()
  if (!cleaned) return 'Studio Product'
  const words = cleaned.split(/\s+/).slice(0, 4).join(' ')
  return words.charAt(0).toUpperCase() + words.slice(1)
}

function buildDiscoveryResponse(userPrompt: string, targetModelName: string): string {
  const topic = extractProjectName(userPrompt)
  return `<think>
Classifying product archetype for "${topic}".
Core Loop hypothesis: high-frequency creation/inspection loop requiring <100ms response feel and zero visual clutter.
Ranking architectural unknowns by impact × uncertainty × downstream propagation:
1. Primary workspace density & navigation model (affects route map, sidebar geometry, and responsive breakpoints).
2. Aesthetic archetype & surface contrast strategy (determines OKLCH ΔL steps and APCA Lc targets).
Dependent-question gating: both questions are independent parent cards; deferring granular permissions and data schema until scope is locked.
Target coding model calibrated: ${targetModelName}.
</think>
Before compiling the full architecture for **${topic}**, let's lock two foundational decisions that shape the layout geometry and visual system.

<discovery_cards>
[
  {
    "id": "workspace_density",
    "question": "What spatial density fits the primary Core Loop?",
    "why": "Determines navigation chrome, panel split ratios, keyboard shortcut depth, and mobile collapse behavior.",
    "options": [
      {
        "label": "High-Density Studio",
        "description": "Collapsible sidebar, inspector split-pane, Cmd+K palette, and tabular-nums telemetry (Linear / Figma cadence)."
      },
      {
        "label": "Calm Editorial Canvas",
        "description": "Generous whitespace, single focused reading column, and progressive disclosure chrome (Claude / Craft cadence)."
      },
      {
        "label": "Spatial Split Workspace",
        "description": "Live interactive preview canvas paired side-by-side with a conversational or control rail."
      }
    ],
    "allow_other": true
  },
  {
    "id": "visual_archetype",
    "question": "Which aesthetic archetype should anchor the OKLCH token system?",
    "why": "Locks canvas luminance steps (ΔL ≈ 0.04), typography hierarchy, and accent restraint before writing component specs.",
    "options": [
      {
        "label": "Obsidian & Terracotta Dusk",
        "description": "Deep charcoal surfaces (#0B0B0D → #17171B), 1px hairlines, and a single warm #FF8A6B (8.0:1 AAA) accent."
      },
      {
        "label": "Swiss Grid / Monochrome",
        "description": "Strict typographic hierarchy, crisp hairlines, near-zero color chrome, and high-contrast monochrome ink."
      },
      {
        "label": "Warm Paper Editorial",
        "description": "Tactile off-white canvas (#FAF8F5), serif display headlines, and deep terracotta ink for long reading sessions."
      }
    ],
    "allow_other": true
  }
]
</discovery_cards>`
}

function buildCritiqueResponse(_userPrompt: string): string {
  return `<think>
Scanning user proposal against Frame's 65-item Anti-Pattern Catalog.
Detected violations:
1. Decorative purple-pink mesh gradients & neon glow borders -> lowers signal-to-noise ratio and degrades APCA Lc contrast on overlaid text.
2. Dense glassmorphism behind data tables -> increases GPU composite cost (>8.33ms at 120Hz) and muddies tabular legibility.
3. 400ms bouncy Cmd+K modal -> violates 0ms command-palette entry contract and ζ >= 0.85 damping ratio for productivity tools.
4. Fake sparklines / redundant KPI cards -> decorative clutter without actionable decision affordance.
Formulating direct, measurable engineering critique + concrete architectural replacement.
</think>
### Direct Diagnosis

This pattern falls into **4 high-severity UI/UX anti-patterns** that actively hurt legibility, perceived speed, and visual credibility:

1. **Purple-pink mesh gradients + neon borders** destroy foreground contrast and immediately read as generic AI-generated scaffolding. Overlaid metadata frequently drops below **APCA Lc 45** and **WCAG 2.2 AA (4.5:1)**.
2. **Glassmorphism (\`backdrop-filter: blur\`) behind dense tables** forces continuous GPU re-compositing during scroll (blowing past the **8.33 ms / 120 Hz** frame budget) while reducing row-scan legibility.
3. **A 400 ms bouncy \`Cmd+K\` modal** breaks muscle memory. Command palettes are high-frequency keyboard tools: they **MUST** open with **0 ms latency** (or ≤ 90 ms crisp opacity/scale settle with damping ratio **ζ ≥ 0.85** — zero overshoot).
4. **6 KPI cards with decorative sparklines** inflate cognitive load without advancing the user's Core Loop.

---

### Superior Architectural Replacement

> **Replace decorative chrome with luminance hierarchy and intentional restraint.**

| Layer | Replace This | With This Specification |
|---|---|---|
| **Surfaces** | Mesh gradient + heavy blur cards | Solid Obsidian OKLCH steps (\`#0B0B0D\` → \`#111114\` → \`#17171B\`, \`ΔL ≈ 0.04\`) separated by **1px hairline borders** (\`rgba(255,255,255,0.08)\`). |
| **Accent** | Multi-hue neon glows | **Single intentional accent** (\`#FF8A6B\`, \`8.0:1 AAA\` on dark) reserved strictly for primary actions and active focus states. |
| **Data Strip** | 6 fake sparkline cards | One compact **3-metric tabular-nums strip** (\`font-variant-numeric: tabular-nums\`) tied directly to filterable table views. |
| **Command Palette** | 400 ms spring bounce | **0 ms instant mount** on \`Cmd+K\`, keyboard arrow navigation, \`160 ms\` exit fade (\`cubic-bezier(0.22, 1, 0.36, 1)\`). |

Shall we lock this replacement architecture in and compile the full **Handoff Blueprint**?`
}

function buildBlueprintResponse(userPrompt: string, targetModelId: string): string {
  const model = getTargetModel(targetModelId)
  const projectName = extractProjectName(userPrompt)

  const headerBlock =
    model.family === 'google_gemini'
      ? `# CRITICAL CONSTRAINTS

- You MUST implement every screen, state, and interaction contract below with zero placeholder dead buttons.
- You MUST strictly obey the OKLCH luminance hierarchy and WCAG 2.2 AA / APCA contrast floors.
- You MUST NOT introduce purple/blue mesh gradients, heavy drop shadows on dark surfaces, or \`transition: all\`.

# ${projectName} — Architectural Blueprint`
      : model.family === 'openai_codex'
        ? `# Identity

You are building **${projectName}**, a flagship local-first studio interface engineered to Apple / Linear / Claude craft standards.
Default stack: TypeScript + React 19 + Vite + Tailwind CSS v4 + shadcn/ui + Motion + Lucide.`
        : `# ${projectName} — Architectural Specification

> Calibrated for **${model.name}** · Style: *${model.style}*`

  const closingGate =
    model.family === 'google_gemini'
      ? `## Self-Reflection Checklist

- [ ] Every interactive control has hover, active (\`scale-[0.98]\`), and \`focus-visible\` states.
- [ ] All 4 empty-state variants and skeleton loaders match final layout geometry (\`CLS = 0\`).
- [ ] \`Cmd+K\` command palette opens with \`0 ms\` perceived latency and supports full keyboard navigation.
- [ ] \`npx tsc --noEmit\` and production build exit with code \`0\`.`
      : model.family === 'openai_codex'
        ? `# Agent Instructions

- Implement full client persistence (\`localStorage\` / IndexedDB) across all views.
- Run \`npx tsc --noEmit\` and \`npm run build\` before concluding.
- Verify every acceptance criterion below against the rendered DOM.`
        : `## Verification & Anti-Slop Gate (${model.name})

- **Required Gate:** ${model.requiredGate}.
- **Zero AI Slop:** No unrequested marketing fluff, no decorative icon-in-circle grids, no neon glows, no \`transition: all\`.
- **Build Gate:** Run \`npx tsc --noEmit\` and \`npm run build\` to verify zero broken imports or type errors.`

  return `<think>
Entering Mode 4: BLUEPRINT_HANDOFF (6-Phase Compilation).
Phase 1 — Grounding:
- FACT: User requested "${projectName}" with high-craft studio ergonomics.
- DECISION: Obsidian dark-first surface ladder (ΔL ≈ 0.04), Terracotta Dusk #FF8A6B primary accent (8.0:1 AAA), Sentient + Geist + JetBrains Mono typography.
- ASSUMPTION: Local-first persistence with clean adapter boundary for future backend sync.
Phase 2 — Domain & States: Defined entities, route map, loading skeletons (CLS=0), 4 empty-state variants, 4xx/5xx/offline errors, min-w-0 overflow protection.
Phase 3 — Spatial & Interaction Contracts: Top -> Bottom layout dissection; zero dead controls.
Phase 4 — Visual System: OKLCH perceptual scale, WCAG 2.2 AA + APCA Lc >= 75 body, fluid clamp() rem+vw, 4px/8px grid, concentric radii.
Phase 5 — Motion Choreography: ζ >= 0.85 springs, 0ms Cmd+K, GPU transform/opacity only, prefers-reduced-motion.
Phase 6 — Target-Model Adaptation: Applying ${model.name} (${model.family}) rules and required gate (${model.requiredGate}).
</think>
I have created a complete blueprint prompt for **${model.name}** to build **${projectName}**. You can inspect the rendered specification, copy the raw prompt, or audit the OKLCH design tokens in the right-hand **Blueprint Inspector**.

<handoff_prompt>
${headerBlock}

## 1. Product Vision & Core Loop

- **Core Loop:** Capture intent → refine architectural constraints interactively → inspect live visual & token output → export production-ready artifact in under 60 seconds.
- **Grounding Boundary:**
  - \`FACT\`: Workspace requires multi-project organization, instant keyboard navigation, and zero visual clutter.
  - \`DECISION\`: Dark-first Obsidian surface hierarchy paired with a single warm Terracotta Dusk accent (\`#FF8A6B\`) for 8.0:1 AAA contrast.
  - \`ASSUMPTION\`: Client-side persistence (\`localStorage\`) with a modular adapter interface ready for local WebGPU or remote API swap.

## 2. Spatial Architecture (Top → Bottom)

1. **Collapsible Left Rail (\`260px\` desktop / slide-over Sheet mobile):** Brand wordmark, Primary New Action (\`Cmd+N\`), Quick Search (\`Cmd+K\`), Projects tree, Recents list, and Local Runtime status footer.
2. **Primary Studio Canvas (\`flex-1 min-w-0\`):** Centered \`768px\` editorial reading column, dynamic empty-state greeting, streaming conversation thread, and floating elevated composer anchored at the bottom.
3. **Right Inspector Panel (\`480px\` split-pane):** Opens on artifact selection with 3 tabs (\`Rendered\`, \`Raw Prompt\`, \`OKLCH Tokens\`), 1-click Copy, and Markdown export.

## 3. Design System Tokens (OKLCH + Contrast)

| Token | Value | Hex | Contrast / Step |
|---|---|---|---|
| \`--bg-canvas\` | \`oklch(0.148 0.004 285)\` | \`#0B0B0D\` | Base Canvas |
| \`--bg-surface\` | \`oklch(0.184 0.005 285)\` | \`#111114\` | \`ΔL +0.036\` |
| \`--bg-elevated\` | \`oklch(0.220 0.006 285)\` | \`#17171B\` | \`ΔL +0.036\` |
| \`--terracotta-400\` | \`oklch(0.756 0.149 36)\` | \`#FF8A6B\` | **8.0:1 AAA** on dark |
| \`--fg-primary\` | \`oklch(0.960 0.004 60)\` | \`#F4F2F0\` | **APCA Lc 96** |
| \`--fg-muted\` | \`oklch(0.660 0.006 60)\` | \`#96928E\` | **APCA Lc 62** |

- **Typography:** Display \`Sentient\` (Medium 500, \`-0.05em\` logo tracking), UI \`Geist\`, Telemetry/Code \`JetBrains Mono\` (\`tabular-nums\`).
- **Fluid Scale:** Headings MUST use \`clamp(1.75rem, 2.4vw + 1rem, 2.75rem)\` so 200% browser zoom remains intact (WCAG 1.4.4).
- **Concentric Radii:** \`inner = max(0px, outer - inset)\` across composer, cards, and popovers.

## 4. Complete State Matrix

- **Loading:** Geometry-matched skeletons (\`CLS = 0\`) + GPU-composited Thinking Orb with live status verbs.
- **Empty:** First-use (dynamic editorial greeting + starter chips), Cleared (undo toast), No Results (clear filter CTA), Permission/Hardware Gate (WebGPU fallback notice).
- **Error:** Inline non-destructive banner with Retry action; never lose user composer draft on failure.
- **Overflow:** Every flex container MUST apply \`min-w-0\`; dynamic counters MUST use \`tabular-nums\`.

## 5. Motion Choreography & Physics

- **Springs:** \`stiffness: 380, damping: 32, mass: 0.9\` (\`ζ ≥ 0.85\`, crisp settle, zero wobble).
- **Command Palette & Popovers:** \`0 ms\` mount latency on \`Cmd+K\`.
- **GPU Budget:** Animate ONLY \`transform\` and \`opacity\`. Respect \`prefers-reduced-motion: reduce\`.

## 6. Acceptance Criteria (Given / When / Then)

- **Given** a fresh session, **When** the user clicks New Frame or refreshes, **Then** a new 1-sentence editorial greeting renders in \`Sentient\` and the composer is focused.
- **Given** a prompt submission, **When** inference begins, **Then** the Thinking Orb animates with cycling status labels and a collapsible reasoning drawer without shifting layout.
- **Given** a compiled \`<handoff_prompt>\`, **When** the user clicks Copy Prompt, **Then** the raw spec is copied to the clipboard with tactile visual confirmation.

${closingGate}
</handoff_prompt>`
}

function decideResponse(
  messages: readonly ThreadMessage[],
  targetModelId: string,
  mode: PromptMode
): string {
  const userText = getLastUserText(messages)
  const projectSeedText = getFirstUserText(messages) || userText
  const lower = userText.toLowerCase()
  const assistantTurns = messages.filter((m) => m.role === 'assistant').length

  if (mode === 'critique') {
    return buildCritiqueResponse(userText)
  }
  if (mode === 'blueprint') {
    return buildBlueprintResponse(projectSeedText, targetModelId)
  }
  if (mode === 'discovery') {
    return buildDiscoveryResponse(projectSeedText, targetModelId)
  }

  // Auto mode heuristics
  if (
    lower.includes('critique') ||
    lower.includes('audit') ||
    lower.includes('review') ||
    lower.includes('slop') ||
    lower.includes('gradient') ||
    lower.includes('krytyk')
  ) {
    return buildCritiqueResponse(userText)
  }

  if (
    lower.includes('blueprint') ||
    lower.includes('handoff') ||
    lower.includes('compile') ||
    lower.includes('selected architectural choices') ||
    lower.includes('lock this') ||
    lower.includes('proceed') ||
    assistantTurns >= 1
  ) {
    return buildBlueprintResponse(projectSeedText, targetModelId)
  }

  return buildDiscoveryResponse(projectSeedText, targetModelId)
}

export function createFrameMockAdapter(config: AdapterConfigRef): ChatModelAdapter {
  return {
    async *run({ messages, abortSignal }) {
      const targetModelId = config.getTargetModelId()
      const mode = config.getPromptMode()
      const fullResponse = decideResponse(messages, targetModelId, mode)

      // Stream in natural variable-sized token chunks so <think> orb + statuses feel realistic
      let cursor = 0
      const thinkEndIdx = fullResponse.indexOf('</think>')

      while (cursor < fullResponse.length) {
        if (abortSignal.aborted) {
          return
        }

        const inThinkPhase = thinkEndIdx !== -1 && cursor < thinkEndIdx + 8
        // Slightly slower during <think> so the user can enjoy the Thinking Orb + dynamic statuses (~2.4s)
        const chunkSize = inThinkPhase ? 18 : 28
        const delayMs = inThinkPhase ? 52 : 16

        cursor = Math.min(fullResponse.length, cursor + chunkSize)
        const slice = fullResponse.slice(0, cursor)

        yield {
          content: [{ type: 'text' as const, text: slice }],
        }

        await new Promise<void>((resolve) => {
          const timer = setTimeout(resolve, delayMs)
          abortSignal.addEventListener(
            'abort',
            () => {
              clearTimeout(timer)
              resolve()
            },
            { once: true }
          )
        })
      }
    },
  }
}
