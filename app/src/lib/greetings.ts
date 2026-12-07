export const FRAME_GREETINGS: readonly string[] = [
  'What are we framing today?',
  "Let's put it into a Frame.",
  'Shape the idea before a single pixel.',
  'Turn a rough concept into a clear blueprint.',
  'Every thoughtful interface starts with a Frame.',
  'What product deserves a cleaner design today?',
  'Start with the core loop, refine to the detail.',
  'Bring the concept. Let’s craft the architecture.',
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
    (item) => item.idx !== lastIndex && item.text !== previous,
  )

  const pool =
    candidates.length > 0
      ? candidates
      : FRAME_GREETINGS.map((text, idx) => ({ text, idx }))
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
}[] = [
  {
    title: 'Design a personal treasury app',
    subtitle: 'Structure the workspace, navigation, and visual hierarchy',
    prompt:
      'Design a minimalist dark-first personal wealth & multi-currency treasury app for founders. Start with the most critical architectural questions.',
  },
  {
    title: 'Critique a cluttered dashboard',
    subtitle: 'Identify visual noise and simplify the layout',
    prompt:
      'Critique this design: a SaaS dashboard with purple-pink mesh gradients, 6 KPI cards with fake sparklines, glassmorphism over dense data tables, and a 400ms bouncy Cmd+K modal.',
  },
  {
    title: 'Frame an editorial writing studio',
    subtitle: 'Calm typography paired with fast keyboard flows',
    prompt:
      'Help me frame a calm, keyboard-first research & writing studio combining Linear speed with Apple editorial typography.',
  },
  {
    title: 'Compile a full build blueprint',
    subtitle: 'Generate a ready-to-paste specification for your model',
    prompt:
      'Compile a complete handoff blueprint for a local-first AI audio waveform editor with a 3-pane studio layout and warm terracotta accents.',
  },
]
