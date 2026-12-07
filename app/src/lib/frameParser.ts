export interface DiscoveryOption {
  label: string
  description: string
}

export interface DiscoveryCard {
  id: string
  question: string
  why: string
  options: DiscoveryOption[]
  allow_other: boolean
}

export interface ExtractedToken {
  name: string
  value: string
  swatch: string
  contrast?: string
  role: string
}

export interface BlueprintArtifact {
  id: string
  title: string
  targetModel: string
  rawPrompt: string
  tokens: ExtractedToken[]
  createdAt: number
}

export interface ParsedFrameMessage {
  thinkContent: string
  isThinking: boolean
  bodyMarkdown: string
  discoveryCards: DiscoveryCard[]
  handoffPrompt: string | null
  isStreamingHandoff: boolean
  blueprintTitle: string
}

const DEFAULT_TOKENS: ExtractedToken[] = [
  { name: '--bg-canvas', value: 'oklch(0.148 0.004 285)', swatch: '#0B0B0D', contrast: 'Base', role: 'Canvas Layer' },
  { name: '--bg-surface', value: 'oklch(0.184 0.005 285)', swatch: '#111114', contrast: 'ΔL +0.036', role: 'Sidebar & Inspector' },
  { name: '--bg-elevated', value: 'oklch(0.220 0.006 285)', swatch: '#17171B', contrast: 'ΔL +0.036', role: 'Cards & Composer' },
  { name: '--terracotta-400', value: 'oklch(0.756 0.149 36)', swatch: '#FF8A6B', contrast: '8.0:1 AAA', role: 'Primary Action Accent' },
  { name: '--terracotta-500', value: 'oklch(0.562 0.145 27)', swatch: '#C85A49', contrast: '4.6:1 AA', role: 'Light Mode Accent' },
  { name: '--fg-primary', value: 'oklch(0.960 0.004 60)', swatch: '#F4F2F0', contrast: 'Lc 96', role: 'Primary Text' },
  { name: '--fg-muted', value: 'oklch(0.660 0.006 60)', swatch: '#96928E', contrast: 'Lc 62', role: 'Secondary Metadata' },
]

export function extractTokensFromPrompt(prompt: string): ExtractedToken[] {
  const tokens: ExtractedToken[] = []
  const seen = new Set<string>()

  // Parse markdown token tables: | `--token` | `oklch(...)` | `#HEX` | contrast |
  const tableRowRegex =
    /\|\s*`?(--[a-z0-9-]+)`?\s*\|\s*`?(oklch\([^)]+\))`?\s*\|\s*`?(#[0-9A-Fa-f]{6})`?\s*\|\s*([^|\n]+?)\s*\|/gi

  for (const match of prompt.matchAll(tableRowRegex)) {
    const name = match[1].trim()
    const oklchVal = match[2].trim()
    const hex = match[3].trim()
    const contrastRaw = match[4].replace(/\*\*/g, '').replace(/`/g, '').trim()
    if (seen.has(name)) continue
    seen.add(name)

    const defaultMatch = DEFAULT_TOKENS.find((d) => d.name === name)
    tokens.push({
      name,
      value: `${oklchVal} · ${hex}`,
      swatch: hex,
      contrast: contrastRaw || defaultMatch?.contrast,
      role: defaultMatch?.role || 'Blueprint Token',
    })
  }

  return tokens.length >= 3 ? tokens.slice(0, 8) : DEFAULT_TOKENS
}

export function parseFrameMessage(raw: string, isMessageRunning: boolean): ParsedFrameMessage {
  let working = raw
  let thinkContent = ''
  let isThinking = false

  // 1. Parse <think>...</think>
  const thinkOpenIdx = working.indexOf('<think>')
  if (thinkOpenIdx !== -1) {
    const thinkCloseIdx = working.indexOf('</think>', thinkOpenIdx)
    if (thinkCloseIdx !== -1) {
      thinkContent = working.slice(thinkOpenIdx + 7, thinkCloseIdx).trim()
      working = working.slice(0, thinkOpenIdx) + working.slice(thinkCloseIdx + 8)
    } else {
      thinkContent = working.slice(thinkOpenIdx + 7).trim()
      isThinking = isMessageRunning
      working = working.slice(0, thinkOpenIdx)
    }
  }

  // 2. Parse <discovery_cards>...</discovery_cards>
  let discoveryCards: DiscoveryCard[] = []
  const cardsOpenIdx = working.indexOf('<discovery_cards>')
  if (cardsOpenIdx !== -1) {
    const cardsCloseIdx = working.indexOf('</discovery_cards>', cardsOpenIdx)
    if (cardsCloseIdx !== -1) {
      const jsonStr = working.slice(cardsOpenIdx + 17, cardsCloseIdx).trim()
      try {
        const parsed = JSON.parse(jsonStr)
        if (Array.isArray(parsed)) {
          discoveryCards = parsed
        }
      } catch {
        // wait until valid JSON
      }
      working = working.slice(0, cardsOpenIdx) + working.slice(cardsCloseIdx + 18)
    } else {
      // still streaming discovery cards JSON; hide raw XML/JSON from prose
      working = working.slice(0, cardsOpenIdx)
    }
  }

  // 3. Parse <handoff_prompt>...</handoff_prompt>
  let handoffPrompt: string | null = null
  let isStreamingHandoff = false
  const handoffOpenIdx = working.indexOf('<handoff_prompt>')
  if (handoffOpenIdx !== -1) {
    const handoffCloseIdx = working.indexOf('</handoff_prompt>', handoffOpenIdx)
    if (handoffCloseIdx !== -1) {
      handoffPrompt = working.slice(handoffOpenIdx + 16, handoffCloseIdx).trim()
      working = working.slice(0, handoffOpenIdx) + working.slice(handoffCloseIdx + 17)
    } else {
      handoffPrompt = working.slice(handoffOpenIdx + 16).trim()
      isStreamingHandoff = isMessageRunning
      working = working.slice(0, handoffOpenIdx)
    }
  }

  // Infer a clean blueprint title if handoff exists
  let blueprintTitle = 'Architectural Blueprint'
  if (handoffPrompt) {
    const headingMatch = handoffPrompt.match(/^#\s+(?:Identity\s*[:—-]\s*|Product\s*[:—-]\s*)?(.+)$/m)
    if (headingMatch?.[1]) {
      const candidate = headingMatch[1].replace(/[*`#]/g, '').trim()
      if (candidate.length > 2 && candidate.toLowerCase() !== 'critical constraints') {
        blueprintTitle = candidate.slice(0, 48)
      }
    }
  }

  return {
    thinkContent,
    isThinking,
    bodyMarkdown: working.trim(),
    discoveryCards,
    handoffPrompt,
    isStreamingHandoff,
    blueprintTitle,
  }
}
