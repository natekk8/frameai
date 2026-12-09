export interface StudioGreeting {
  headline: string;
  subtitle: string;
}

export const STUDIO_GREETINGS: StudioGreeting[] = [
  {
    headline: "What are we building?",
    subtitle: "Shape the architecture first, then compile a verified handoff.",
  },
  {
    headline: "Where shall we begin?",
    subtitle: "Clarify layout, tokens, and states before writing a line of code.",
  },
  {
    headline: "Ready to architect.",
    subtitle: "Define constraints once and compile cleanly for your target model.",
  },
  {
    headline: "What’s on the drafting table?",
    subtitle: "From first design decision to production-ready specification.",
  },
  {
    headline: "Sketch the next surface.",
    subtitle: "Local discovery, calibrated contrast, and deterministic contracts.",
  },
  {
    headline: "Let’s frame the system.",
    subtitle: "Turn rough ideas into uncompromising UI/UX blueprints.",
  },
];

export function pickRandomGreetingIndex(excludeIndex?: number): number {
  if (STUDIO_GREETINGS.length <= 1) return 0;
  let next = Math.floor(Math.random() * STUDIO_GREETINGS.length);
  if (excludeIndex !== undefined && next === excludeIndex) {
    next = (next + 1) % STUDIO_GREETINGS.length;
  }
  return next;
}
