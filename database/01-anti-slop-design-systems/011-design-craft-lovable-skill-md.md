---
name: lovable
description: Use this skill whenever building, editing, or reviewing user-facing software with Lovable — web apps, dashboards, marketing sites, SaaS surfaces, component libraries, or any code change that produces visual output. Triggers on requests to "build a UI", "design a page", "make a component", "improve the look", "polish this", "make it production-ready", or whenever scaffolding a new app, screen, or feature with visible surface area. Encodes Lovable's opinionated defaults for Tailwind CSS, shadcn/ui, oklch design tokens, typography, spacing, color, motion, accessibility, and the component patterns that hold up under real users.
version: 1.0.0
triggers:
  - build a UI
  - design a page
  - make a component
  - improve the look
  - polish this
  - make it production-ready
  - SaaS landing page
  - marketing site
stack:
  - Vite
  - React
  - TanStack Router
  - Tailwind CSS
  - shadcn/ui
  - TypeScript
  - Framer Motion
  - oklch
---

# Lovable Design & Development Skill

A comprehensive guide to creating professional-grade, visually distinctive web applications with exceptional UI/UX — the Lovable way.

---

---

## Design Philosophy

### Core Principles

1. **Commit to a tone, don't average across them** — "Modern and clean" is a non-decision. Pick one: brutally minimal, maximalist, editorial, retro-futuristic, technical, soft-Scandi, neo-brutalist. Execute with conviction.
2. **Restraint compounds** — Negative space, a single signature move, and disciplined tokens beat ten "nice touches."
3. **Specific over generic** — Specific copy, specific imagery, specific iconography. Generic everything is the AI tell.
4. **Tokens are law** — Every visual decision lives in CSS variables. Components consume tokens, never hex.
5. **Composition is load-bearing** — Layout choices (asymmetry, density, hierarchy) carry more weight than color or font picks.
6. **Ship interesting, never ugly** — Be bold, but never at the cost of legibility or polish.

### The Lovable Aesthetic

- A clear point of view in the first viewport — display typography, an unexpected layout move, or a signature gradient
- Semantic tokens in `oklch` for color, with composite tokens for gradients/shadows/transitions
- shadcn/ui as the foundation, **extended via variants** rather than overridden inline
- Motion that earns its place: one or two signature transitions, not micro-interactions on every element
- Generous spacing on marketing surfaces, tight precision on app surfaces

### The First Question Before Coding

Before writing any component, answer three things in one sentence each:

1. **Purpose** — Who uses this and what problem does it solve?
2. **Tone** — Named direction with a reference (e.g. "editorial like Stripe Press", "technical like Linear", "playful like Arc").
3. **Differentiator** — The one move that makes this memorable.

If you can't answer all three, generate 2–3 distinct directions for the user to pick from before building. Never silently average.

---

## Color System

### The 3–5 Color Rule

**Use exactly 3–5 colors total.** This constraint is what makes designs read as intentional.

#### Required Structure

```
1   Primary brand color   → CTAs, key actions, brand identity
2-3 Neutrals              → Backgrounds, text, borders, surfaces
1-2 Accents               → Status, highlights, secondary actions
```

#### Color Selection Guidelines

| Use Case          | Recommendation                                        |
| ----------------- | ----------------------------------------------------- |
| Primary actions   | Saturated, accessible brand color                     |
| Backgrounds       | Off-whites, soft tinted neutrals (never pure white)   |
| Text              | Near-black in `oklch(0.13–0.20 …)`, never pure black  |
| Borders/Dividers  | Very subtle neutrals, often with 10–20% opacity       |
| Success states    | Greens in the teal family                             |
| Error/destructive | Warm reds, never neon                                 |
| Warning states    | Amber/orange tones                                    |

#### Color Temperature Rules

- **DO** use analogous palettes: blue→teal, purple→pink, orange→red.
- **DON'T** mix opposing temperatures across primary surfaces: pink→green, orange→blue, red→cyan.
- **Avoid purple/violet as primary** unless explicitly requested or the brand calls for it. It's the AI default tell.

#### Gradient Rules

- Avoid gradients unless the direction calls for them — solid colors are cleaner.
- If gradients are used:
  - Subtle accents only (hero glow, button hover, decorative blur) — never on primary text or core UI.
  - 2–3 color stops maximum.
  - Analogous colors only.
  - Define as a composite token (`--gradient-primary`), never inline.

### Design Tokens — oklch + shadcn convention

Lovable projects use **oklch** for color (wider gamut, perceptually uniform, easy to derive variants). Define tokens in `src/styles.css`:

```css
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
}

:root {
  --radius: 0.625rem;

  /* Surfaces */
  --background: oklch(1 0 0);
  --foreground: oklch(0.129 0.042 264.695);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.129 0.042 264.695);

  /* Brand */
  --primary: oklch(0.55 0.22 265);
  --primary-foreground: oklch(0.99 0 0);
  --primary-glow: oklch(0.70 0.22 265);

  /* Composite tokens — define gradients, shadows, transitions ONCE */
  --gradient-primary: linear-gradient(135deg, var(--primary), var(--primary-glow));
  --gradient-subtle: linear-gradient(180deg, var(--background), oklch(0.97 0.01 265));
  --shadow-elegant: 0 10px 30px -10px color-mix(in oklab, var(--primary) 30%, transparent);
  --shadow-glow:    0 0 40px color-mix(in oklab, var(--primary-glow) 40%, transparent);
  --transition-smooth: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  /* States */
  --secondary: oklch(0.968 0.007 247.896);
  --secondary-foreground: oklch(0.208 0.042 265.755);
  --muted: oklch(0.968 0.007 247.896);
  --muted-foreground: oklch(0.554 0.046 257.417);
  --destructive: oklch(0.577 0.245 27.325);
  --destructive-foreground: oklch(0.984 0.003 247.858);
  --border: oklch(0.929 0.013 255.508);
  --input: oklch(0.929 0.013 255.508);
  --ring: oklch(0.704 0.04 256.788);
}

.dark {
  /* Every :root token MUST have a dark counterpart */
  --background: oklch(0.129 0.042 264.695);
  --foreground: oklch(0.984 0.003 247.858);
  /* ...etc */
}
```

**Critical Rules:**

- Never write `text-white`, `bg-black`, `bg-[#hex]`, or `text-blue-500` inside components.
- Define color in **oklch**, not HSL or hex. It makes hover/active/glow derivations trivial.
- Composite tokens (`--gradient-*`, `--shadow-*`, `--transition-*`) live alongside colors. Don't redefine gradients per component.
- If dark mode is in scope, every `:root` token gets a `.dark` counterpart. Audit by token name.

---

## Typography

### The 2 Font Maximum Rule

**Limit to 2 font families.** More creates visual chaos.

#### Font Pairing Strategy

```
Display: distinctive personality, used at large sizes (hero, section heads)
Body:    highly readable, used everywhere else
```

#### Avoid the AI Defaults

Refuse Inter / Poppins / Roboto / Open Sans as the sole choice. They read as "I didn't decide."
