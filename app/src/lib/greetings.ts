export const FRAME_GREETINGS: readonly string[] = [
  "Let's put it to a Frame.",
  'Frame the architecture before a single pixel.',
  'What are we framing today?',
  'Design with intent, ship without slop.',
  'Shape the system, then build it.',
  'Turn the rough idea into a blueprint.',
  'Every great interface begins inside a Frame.',
  'Let’s compose something worth shipping.',
  'Bring the concept. We’ll carve the craft.',
  'Start with the loop, refine to the hairline.',
  'Ready to architect your next interface?',
  'Let’s frame the product from first principles.',
  'From vague spark to an uncompromising spec.',
  'Build slower in thought, faster in execution.',
  'What product deserves a cleaner Frame today?',
  'Set the grid. Define the rhythm. Ship.',
]

const LAST_GREETING_KEY = 'frame_last_greeting_index'

export function pickNextGreeting(previous?: string): string {
  let lastIndex = -1
  try {
    const stored = sessionStorage.getItem(LAST_GREETING_KEY)
    if (stored !== null) {
      lastIndex = Number.parseInt(stored, 10)
    }
  } catch {
    // ignore storage errors
  }

  const candidates = FRAME_GREETINGS.map((text, idx) => ({ text, idx })).filter(
    (item) => item.idx !== lastIndex && item.text !== previous
  )

  const pool = candidates.length > 0 ? candidates : FRAME_GREETINGS.map((text, idx) => ({ text, idx }))
  const chosen = pool[Math.floor(Math.random() * pool.length)]

  try {
    sessionStorage.setItem(LAST_GREETING_KEY, String(chosen.idx))
  } catch {
    // ignore storage errors
  }

  return chosen.text
}

export const STARTER_PROMPTS: {
  title: string
  subtitle: string
  prompt: string
  tag: 'Architect' | 'Critique' | 'System' | 'Handoff'
}[] = [
  {
    title: 'Architect a dark-first fintech app',
    subtitle: 'Core loop, OKLCH layers & state matrix',
    prompt:
      'Design a minimalist dark-first personal wealth & multi-currency treasury app for founders. Start with the most critical architectural questions.',
    tag: 'Architect',
  },
  {
    title: 'Critique a generic AI SaaS dashboard',
    subtitle: 'Audit WCAG/APCA contrast & remove AI slop',
    prompt:
      'Critique this design: a SaaS dashboard with purple-pink mesh gradients, 6 KPI cards with fake sparklines, glassmorphism over dense data tables, and a 400ms bouncy Cmd+K modal.',
    tag: 'Critique',
  },
  {
    title: 'Design an editorial notes workspace',
    subtitle: 'Keyboard-first layout & motion choreography',
    prompt:
      'Help me frame a calm, keyboard-first research & writing studio combining Linear speed with Apple editorial typography.',
    tag: 'System',
  },
  {
    title: 'Compile a handoff blueprint now',
    subtitle: 'Full A–Z contract for your target coding model',
    prompt:
      'Compile a complete handoff blueprint for a local-first AI audio waveform editor with a 3-pane studio layout and Terracotta Dusk accents.',
    tag: 'Handoff',
  },
]
