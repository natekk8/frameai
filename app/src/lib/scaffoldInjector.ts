import {
  getTargetModelOption,
  getTechStackOption,
  type TargetModelName,
  type TechStackId,
} from "./models";

export interface ScaffoldConfig {
  targetModel: TargetModelName;
  stack: TechStackId;
  deepBlueprint: boolean;
  critiqueMode: boolean;
  projectName?: string;
  projectContext?: string;
}

/**
 * Dynamic Scaffold Injector:
 * Injects only the exact target-model contract rules, selected stack constraints,
 * and optional Deep Blueprint (A-Z) / Design Critique directives.
 */
export function buildScaffoldSystemMessage(config: ScaffoldConfig): string {
  const model = getTargetModelOption(config.targetModel);
  const stack = getTechStackOption(config.stack);

  const lines: string[] = [
    "[RUNTIME SCAFFOLD INJECTION]",
    `Target Model: ${model.name}`,
    `Target Stack: ${stack.label} — ${stack.directive}`,
  ];

  if (config.projectName) {
    lines.push(
      `Project: ${config.projectName}${config.projectContext ? ` — ${config.projectContext}` : ""}`
    );
  }

  if (config.critiqueMode) {
    lines.push(
      "Active Mode Override: DESIGN_CRITIQUE.",
      "- Reject weak or anti-pattern UI decisions assertively without sycophancy.",
      "- Cite measurable metrics (OKLCH ΔL, APCA Lc, WCAG 2.2 AA, Fitts's Law >= 44px, CLS, 120 Hz <= 8.33 ms, min-w-0, tabular-nums).",
      "- Provide concrete architectural replacements and ask one confirmation question. Do NOT emit <discovery_cards> or <handoff_prompt>."
    );
    return lines.join("\n");
  }

  if (model.family === "anthropic_claude_5") {
    lines.push(
      `Contract Format (${model.name} — Claude 5):`,
      "- Inside <handoff_prompt>, use pure Markdown headings (`## ...`) ONLY.",
      "- FORBIDDEN inside <handoff_prompt>: XML tags (`<context>`, `<constraints>`, `<rules>`, etc.), Chain-of-Thought extraction requests, or token budget numbers.",
      "- MUST include both `MUST` and `MUST NOT` RFC 2119 rules.",
      "- MUST include a `## Acceptance Criteria` section using `Given / When / Then`.",
      `- Required Gate: ${model.requiredGate}.`
    );
  } else if (model.family === "google_gemini") {
    lines.push(
      `Contract Format (${model.name} — Gemini):`,
      "- Inside <handoff_prompt>, MUST start immediately with `# CRITICAL CONSTRAINTS`.",
      "- Pure Markdown ONLY: ZERO XML tags (`<context>`, `<constraints>`, etc.) and ZERO CoT requests inside <handoff_prompt>.",
      "- MUST include both `MUST` and `MUST NOT` RFC 2119 rules and `Given / When / Then` acceptance criteria.",
      "- MUST end <handoff_prompt> with `## Self-Reflection Checklist`.",
      `- Formatting style: ${model.styleNote}.`
    );
  } else {
    lines.push(
      `Contract Format (${model.name} — OpenAI):`,
      "- Inside <handoff_prompt>, MUST start with `# Identity` and include a `<context>...</context>` block.",
      "- Include `# Architecture`, `# UI/UX`, `# Pages`, and `# Agent Instructions` sections.",
      "- MUST include both `MUST` and `MUST NOT` RFC 2119 rules and `Given / When / Then` acceptance criteria.",
      `- Required Gate: ${model.requiredGate}.`
    );
    if (model.name === "OpenAI Astra") {
      lines.push(
        "- MUST include `<ONE_SHOT_RUBRIC>...</ONE_SHOT_RUBRIC>` inside <handoff_prompt>."
      );
    }
  }

  lines.push(
    "Visual & State Completeness:",
    "- Specify perceptual `oklch(L C H)` color tokens and `APCA Lc` contrast targets.",
    "- Cover `loading` (skeleton), `empty`, `error`, and `overflow` (`min-w-0`, `tabular-nums`) states.",
    "Output Packaging & Autonomous Execution:",
    "- Before `<handoff_prompt>` (or `<discovery_cards>`), write exactly 1 concise, natural sentence in the user's language summarizing your architectural response. NEVER mention tag names like `<handoff_prompt>` in that sentence.",
    "- ALWAYS wrap the final compiled prompt inside `<handoff_prompt>...</handoff_prompt>` so Frame opens it cleanly as a Specification Artifact.",
    "- STRICTLY FORBIDDEN inside `<handoff_prompt>`: NEVER emit `<confirmation_gate>` or any instruction telling the coding agent to confirm receipt or pause before coding. The coding agent MUST start implementing immediately."
  );

  if (config.deepBlueprint) {
    lines.push(
      "Deep Blueprint (A–Z) Mode ENABLED:",
      "- Include an exact file tree and component responsibility breakdown.",
      "- Include a typed application state schema (Zustand store + TypeScript interfaces).",
      "- Include a complete keyboard shortcut table.",
      "- REQUIRE `ArrowUp` / `ArrowDown` + `Enter` keyboard navigation directly on main data lists and tables (not only inside modals/command palettes)."
    );
  }

  return lines.join("\n");
}
