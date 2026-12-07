# Medium

Web Design

UX Design

Frontend Development

Design Systems

Tailwind Css

# Clear vs Bold: Swiss and Brutalism for the Web

Manoj Adhikari

Aug 24, 2025

--

Listen

Press enter or click to view image in full size

Press enter or click to view image in full size

Press enter or click to view image in full size

Press enter or click to view image in full size

Order meets edge — Swiss × Brutalist across four UIs.

*Two aesthetics, one goal: readable, fast interfaces. Here’s a compact guide plus a working starter you can paste into a new project today.*

## Why these two?

- **Swiss/International** → order, legibility, repeatable systems (grids, spacing, neutral type).
- **Web/Neo-Brutalism** → character and speed (exposed borders, big type, minimal chrome).
- **Most production sites** benefit from **Swiss bones** with a **Brutalist skin** in key spots (hero, headlines, promos).

Quickstart (5 minutes): React + Tailwind

```
# 1) Create app
npm create vite@latest swiss-brutal -- --template react
cd swiss-brutal
npm i

# 2) Tailwind

npm i -D tailwindcss@3.4.10 postcss autoprefixer
npx tailwindcss init -p
```

`tailwind.config.js`

```
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        body: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      boxShadow: {
        brutal: "6px 6px 0 0 #000000"
      },
      colors: {
        accent: "#f5d00d" // safety yellow
      }
    },
  },
  plugins: [],
}
```

`src/index.css`

```
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Fluid type + motion guard */
:root{
  --body: clamp(1rem, 0.98rem + 0.30vw, 1.125rem);
  --h1:   clamp(2.2rem, 1.2rem + 3.2vw, 3.25rem);
}
body{ font-size: var(--body); line-height: 1.7; }
h1{ font-size: var(--h1); line-height: 1.1; }

:focus-visible{ outline: 3px solid #f5d00d; outline-offset: 2px; }
@media (prefers-reduced-motion: reduce){
  *{ animation:none !important; transition:none !important; }
}
```

**Add fonts (optional)** — in `index.html` head:

```
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=IBM+Plex+Mono:wght@600&display=swap" rel="stylesheet">
```

Swiss layout + Brutalist hero (copy/paste demo)

`src/App.jsx`

```
import { useState } from "react";

function SwissCard({ title, children }) {
  return (
    <article className="border p-6 bg-white">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-base leading-7 text-black/80">{children}</p>
    </article>
  );
}

function BtnSwiss({ children, ...props }) {
  return (
    <button
      className="inline-flex items-center px-4 py-2 border bg-white hover:bg-gray-50 transition-[colors] duration-150"
      {...props}
    >
      {children}
    </button>
  );
}

function BtnBrutal({ children, ...props }) {
  return (
    <button
      className="px-4 py-2 border-2 shadow-brutal active:translate-x-[2px] active:translate-y-[2px]"
      {...props}
    >
      {children}
    </button>
  );
}

export default function App() {
  const [accent, setAccent] = useState(true); // flip to compare styles

  return (
    <main className="min-h-dvh text-black font-body">
      {/* Brutalist hero on top of Swiss page */}
      <header className="grid grid-cols-12 gap-2 md:gap-4 p-4 md:p-6">
        <h1 className="col-span-12 md:col-span-8 border-2 p-4 md:p-6 shadow-brutal font-display">
          Make It Readable. Make It Memorable.
        </h1>
        <div className="col-span-12 md:col-span-4 border p-4">
          <p className="mb-3">Switch accent</p>
          <div className="flex gap-2">
            <BtnSwiss onClick={() => setAccent(false)}>Swiss</BtnSwiss>
            <BtnBrutal onClick={() => setAccent(true)}>Brutalist</BtnBrutal>
          </div>
        </div>
      </header>

      {/* Swiss grid */}
      <section className="container mx-auto grid grid-cols-12 gap-x-6 gap-y-8 p-6"
        style={{ outline: accent ? "3px solid var(--tw-shadow-color)" : "none" }}>
        <SwissCard title="Grid">
          12 columns, consistent gutters. Your team stops guessing.
        </SwissCard>
        <SwissCard title="Type">
          Start with body (16–18px). Headings clamp with <code>clamp()</code>.
        </SwissCard>
        <SwissCard title="Tokens">
          Spacing 4/8/12/16/24…; one accent colour for actions and focus.
        </SwissCard>
      </section>

      {/* Accent banner */}
      <footer className="sticky bottom-0 w-full border-t">
        <div className="flex items-center justify-between px-4 py-3"
             style={{ background: accent ? "#f5d00d" : "#fff" }}>
          <span className="font-semibold">Swiss bones • Brutalist skin</span>
          <a href="#" className="underline">Docs</a>
        </div>
      </footer>
    </main>
  );
}
```

Run it:

```
npm run dev
```

You now have:

- **Swiss**: clean grid, calm cards, predictable spacing.
- **Brutalist**: oversized hero with exposed borders, hard shadow, strong focus ring, single accent.

Press enter or click to view image in full size

live preview

## Practical rules (you can defend in a review)

## When to bias Swiss

- Long reads, dashboards, government/education, anything with governance.
- Need to scale patterns across 50+ screens.
- KPI: **reduced support tickets**, **faster build time**, **consistent CWV**.

## When to bias Brutalist

- Landing pages, portfolios, arts/culture, small tools.
- Need recall and fast production with tiny budgets.
- KPI: **higher recognition**, **more interactions above the fold**, **lower time-to-first-meaningful-click**.

## Accessibility & performance (non-negotiable)

- **Contrast:** meet **WCAG 2.2 AA** — body 4.5:1, large text 3:1.
- **Semantics:** ordered headings; real `<button>` and `<a>`; landmark regions.
- **Motion sensitivity:** wrap animations in `prefers-reduced-motion`.
- **Fonts:** variable fonts or ≤2 weights; host locally where possible; `font-display: swap`.
- **CLS:** set `aspect-ratio` on images/cards; avoid layout jank; lazy-load below-the-fold.

## Patterns to steal

**Brutalist section header**

```
<h2 class="text-3xl md:text-5xl font-display border-b-4 inline-block pb-1">
  Features
</h2>
```

Swiss data card

```
<div class="border p-6 bg-white">
  <h3 class="text-xl font-semibold mb-1">Revenue</h3>
  <p class="text-black/70">Up 12% this quarter.</p>
</div>
```

CTA pair (A/B)

```
<div class="flex gap-3">
  <a class="px-4 py-2 border-2 shadow-brutal" href="/get-started">Get started</a>
  <a class="inline-flex items-center px-4 py-2 border hover:bg-gray-50 transition-[colors] duration-150" href="/docs">Docs</a>
</div>
```

## Token cheatsheet (drop into a design doc)

- **Color**: `text=#0a0a0a`, `surface=#ffffff`, `accent=#f5d00d`, `border=#000` (Brutal) or `#e5e7eb` (Swiss).
- **Spacing**: `4/8/12/16/24/32/48`.
- **Radius**: Swiss `2–4px`, Brutalist `0px`.
- **Shadow**: Swiss `shadow-sm`; Brutalist `6px 6px 0 #000`.
- **Type**: body `Inter 16–18px`, display `IBM Plex Mono/Space Grotesk` for H1/H2

## Mini case notes (what worked for me)

- **Currency Converter** — Swiss form grid + Brutalist rate slab → fewer “where’s the rate?” moments; people copied the result more.
- **Weather** — spacing tokens + fluid type → better mobile scan; bounce dropped.
- **Movie Finder** — exposed borders + chunky pagination → poster taps up; still AA-contrast.

## What to ship this week

1. Pick bias (**Swiss** or **Brutalist**) for the **hero and headers**.
2. Lock **type**: body first, then clamp headings.
3. Create **spacing & color tokens**.
4. Build **button, card, section header** in both variants.
5. Run **keyboard-only** and **reduced-motion** passes.
6. Measure **Core Web Vitals**; fix type/spacing before colour/animation.

*If you want the same style for your* ***currency/weather/movie/portfolio*** *modules, reuse the hero + card patterns above and swap only copy and icons. That’s the whole point:* ***Swiss gives order, Brutalism gives voice.*** *Use both, on purpose.*

**Fluid type**
