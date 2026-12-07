export type ModelFamilyId = 'anthropic_claude_5' | 'google_gemini' | 'openai_codex'

export interface TargetModel {
  id: string
  name: string
  family: ModelFamilyId
  familyLabel: string
  shortBadge: string
  style: string
  requiredGate: string
}

export const MODEL_FAMILIES: {
  id: ModelFamilyId
  label: string
  provider: string
  formatHint: string
}[] = [
  {
    id: 'anthropic_claude_5',
    label: 'Anthropic Claude 5',
    provider: 'Claude',
    formatHint: 'Pure Markdown · Motivated WHY · Anti-Slop Gate',
  },
  {
    id: 'google_gemini',
    label: 'Google Gemini',
    provider: 'Gemini',
    formatHint: 'Strict Markdown · Critical Constraints · Self-Reflection',
  },
  {
    id: 'openai_codex',
    label: 'OpenAI Codex',
    provider: 'OpenAI',
    formatHint: 'Markdown + XML · File Tree · Persistence & Tests',
  },
]

export const TARGET_MODELS: TargetModel[] = [
  {
    id: 'Claude Opus 5.5',
    name: 'Claude Opus 5.5',
    family: 'anthropic_claude_5',
    familyLabel: 'Anthropic Claude 5',
    shortBadge: 'Opus 5.5',
    style: 'Goal & acceptance criteria without micromanagement',
    requiredGate: 'Explicit Anti-Slop Exclusions',
  },
  {
    id: 'Claude Sonnet 5.5',
    name: 'Claude Sonnet 5.5',
    family: 'anthropic_claude_5',
    familyLabel: 'Anthropic Claude 5',
    shortBadge: 'Sonnet 5.5',
    style: 'Motivated UX & architectural trade-offs',
    requiredGate: 'Scope Guard + Build Verification',
  },
  {
    id: 'Claude Haiku 5.5',
    name: 'Claude Haiku 5.5',
    family: 'anthropic_claude_5',
    familyLabel: 'Anthropic Claude 5',
    shortBadge: 'Haiku 5.5',
    style: 'Short directive action verbs',
    requiredGate: 'Completion & Build Gate',
  },
  {
    id: 'Claude Fable 5.2',
    name: 'Claude Fable 5.2',
    family: 'anthropic_claude_5',
    familyLabel: 'Anthropic Claude 5',
    shortBadge: 'Fable 5.2',
    style: 'Clear prose conditional rules, zero jargon',
    requiredGate: 'Code Ownership Directive',
  },
  {
    id: 'Gemini Carbon',
    name: 'Gemini Carbon',
    family: 'google_gemini',
    familyLabel: 'Google Gemini',
    shortBadge: 'Carbon',
    style: 'High-level architecture & acceptance criteria',
    requiredGate: 'Self-Reflection Checklist',
  },
  {
    id: 'Gemini Neon',
    name: 'Gemini Neon',
    family: 'google_gemini',
    familyLabel: 'Google Gemini',
    shortBadge: 'Neon',
    style: 'Markdown tables for tokens, breakpoints & states',
    requiredGate: 'Self-Reflection Checklist',
  },
  {
    id: 'Gemini Hydrogen',
    name: 'Gemini Hydrogen',
    family: 'google_gemini',
    familyLabel: 'Google Gemini',
    shortBadge: 'Hydrogen',
    style: 'Numbered file-by-file plan with concrete values',
    requiredGate: 'Self-Reflection Checklist',
  },
  {
    id: 'OpenAI Astra',
    name: 'OpenAI Astra',
    family: 'openai_codex',
    familyLabel: 'OpenAI Codex',
    shortBadge: 'Astra',
    style: 'Full 6-section contract with one-shot rubric',
    requiredGate: '<ONE_SHOT_RUBRIC> Visual & UX Gate',
  },
  {
    id: 'OpenAI Sol',
    name: 'OpenAI Sol',
    family: 'openai_codex',
    familyLabel: 'OpenAI Codex',
    shortBadge: 'Sol',
    style: 'Dense goal, screens, tokens & acceptance specs',
    requiredGate: 'Full Persistence + Test Verification',
  },
  {
    id: 'OpenAI Terra',
    name: 'OpenAI Terra',
    family: 'openai_codex',
    familyLabel: 'OpenAI Codex',
    shortBadge: 'Terra',
    style: 'Explicit file tree with phased verification',
    requiredGate: 'Full Persistence + Phased Checks',
  },
  {
    id: 'OpenAI Luna',
    name: 'OpenAI Luna',
    family: 'openai_codex',
    familyLabel: 'OpenAI Codex',
    shortBadge: 'Luna',
    style: 'Explicit file tree & step-by-step components',
    requiredGate: 'Full Persistence + Build Gate',
  },
]

export function getTargetModel(id: string): TargetModel {
  return TARGET_MODELS.find((m) => m.id === id) ?? TARGET_MODELS[0]
}
