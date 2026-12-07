export type ModelFamilyId = 'anthropic_claude_5' | 'google_gemini' | 'openai_codex'

export interface TargetModel {
  id: string
  name: string
  family: ModelFamilyId
  familyLabel: string
  style: string
  requiredGate: string
}

export const MODEL_FAMILIES: {
  id: ModelFamilyId
  label: string
  provider: string
}[] = [
  {
    id: 'anthropic_claude_5',
    label: 'Claude',
    provider: 'Claude',
  },
  {
    id: 'google_gemini',
    label: 'Gemini',
    provider: 'Gemini',
  },
  {
    id: 'openai_codex',
    label: 'ChatGPT',
    provider: 'ChatGPT',
  },
]

export const TARGET_MODELS: TargetModel[] = [
  {
    id: 'Fable',
    name: 'Fable',
    family: 'anthropic_claude_5',
    familyLabel: 'Claude',
    style: 'Clear prose & system rules',
    requiredGate: 'Code Ownership Directive',
  },
  {
    id: 'Opus',
    name: 'Opus',
    family: 'anthropic_claude_5',
    familyLabel: 'Claude',
    style: 'Deep architecture & specs',
    requiredGate: 'Explicit Anti-Slop Exclusions',
  },
  {
    id: 'Sonnet',
    name: 'Sonnet',
    family: 'anthropic_claude_5',
    familyLabel: 'Claude',
    style: 'Balanced UX craft & flow',
    requiredGate: 'Scope Guard + Build Verification',
  },
  {
    id: 'Haiku',
    name: 'Haiku',
    family: 'anthropic_claude_5',
    familyLabel: 'Claude',
    style: 'Fast, concise directives',
    requiredGate: 'Completion & Build Gate',
  },
  {
    id: 'Carbon',
    name: 'Carbon',
    family: 'google_gemini',
    familyLabel: 'Gemini',
    style: 'Architecture & criteria',
    requiredGate: 'Self-Reflection Checklist',
  },
  {
    id: 'Neon',
    name: 'Neon',
    family: 'google_gemini',
    familyLabel: 'Gemini',
    style: 'Token & state tables',
    requiredGate: 'Self-Reflection Checklist',
  },
  {
    id: 'Hydrogen',
    name: 'Hydrogen',
    family: 'google_gemini',
    familyLabel: 'Gemini',
    style: 'File-by-file blueprints',
    requiredGate: 'Self-Reflection Checklist',
  },
  {
    id: 'Astra',
    name: 'Astra',
    family: 'openai_codex',
    familyLabel: 'ChatGPT',
    style: 'Full visual contract',
    requiredGate: 'Visual & UX Quality Gate',
  },
  {
    id: 'Sol',
    name: 'Sol',
    family: 'openai_codex',
    familyLabel: 'ChatGPT',
    style: 'Concise screen specs',
    requiredGate: 'Persistence + Test Verification',
  },
  {
    id: 'Terra',
    name: 'Terra',
    family: 'openai_codex',
    familyLabel: 'ChatGPT',
    style: 'Explicit file tree',
    requiredGate: 'Persistence + Phased Checks',
  },
  {
    id: 'Luna',
    name: 'Luna',
    family: 'openai_codex',
    familyLabel: 'ChatGPT',
    style: 'Step-by-step components',
    requiredGate: 'Persistence + Build Gate',
  },
]

const LEGACY_MODEL_MAP: Record<string, string> = {
  'Claude Fable 5.2': 'Fable',
  'Claude Opus 5.5': 'Opus',
  'Claude Sonnet 5.5': 'Sonnet',
  'Claude Haiku 5.5': 'Haiku',
  'Gemini Carbon': 'Carbon',
  'Gemini Carbon 3.5': 'Carbon',
  'Gemini Neon': 'Neon',
  'Gemini Neon 3.5': 'Neon',
  'Gemini Hydrogen': 'Hydrogen',
  'Gemini Hydrogen 3.5': 'Hydrogen',
  'OpenAI Astra': 'Astra',
  'GPT Astra 6.1': 'Astra',
  'OpenAI Sol': 'Sol',
  'GPT Sol 6.1': 'Sol',
  'OpenAI Terra': 'Terra',
  'GPT Terra 6.1': 'Terra',
  'OpenAI Luna': 'Luna',
  'GPT Luna 6.0': 'Luna',
}

export function normalizeTargetModelId(id: string): string {
  const mapped = LEGACY_MODEL_MAP[id] ?? id
  return TARGET_MODELS.some((m) => m.id === mapped) ? mapped : 'Opus'
}

export function getTargetModel(id: string): TargetModel {
  const normalized = normalizeTargetModelId(id)
  return TARGET_MODELS.find((m) => m.id === normalized) ?? TARGET_MODELS[1]
}
