# Color palette generator with Next.js 16, Tailwind CSS 4 and OKLCH coding challenge solution

Solution

Submitted 8 days ago

# Color palette generator with Next.js 16, Tailwind CSS 4 and OKLCH

next, react, tailwind-css, typescript, accessibility

P

LVL 4

Cosmic Ocean•690

@brandeth

A solution to the Color palette generator challenge

View live sitePreview (opens in new tab)View codeCode (opens in new tab)

30

## Solution retrospective

---

What are you most proud of, and what would you do differently next time?

**What I'm most proud of**

- **Colors that always work together.** The palettes are generated in OKLCH instead of HSL. Each of the five roles (Page, Cards, Buttons, Footer, Text) has a fixed lightness, so whatever the hue, the Text color still reads on the Page color. When a color falls outside sRGB, a binary search lowers its chroma until it fits. That way the hue and lightness stay the same instead of being clipped. I wrote the OKLCH ↔ sRGB conversion myself rather than pulling in a library.
- **Locks that steer the next palette.** Locked colors stay put through Generate, Undo and Redo. New colors are built around the most colorful locked one, so they fit with what you've kept.
- **Building it in order.** I started with tokens (color, type, spacing, radius, effects, motion), then built each component in all its states on a `/design-system` page, and only then put the app together. When I got to the full layout, most of the hard decisions were already made.
- **Accessibility and motion.** The tabs, radio groups and menus follow the WAI-ARIA patterns with roving focus. The focus ring reads on any swatch color. Copy toasts are announced through a polite status region. All motion comes from a few tokens, and with reduced motion on, every duration drops to 0.
- **Four layouts, all in CSS.** Desktop, tablet, phone, and phone on its side each get their own layout, so nothing jumps on load.

**What I'd do differently**

- **Write tests for the palette logic early.** `palette.ts` is all pure functions (color conversion, gamut mapping, reading the `?colors=` link), which makes it easy to unit test. I checked it by eye instead.
- **Check contrast with numbers, not just lightness.** Fixed lightness gets Text-on-Page contrast most of the way. Next time I'd compute the WCAG ratio and adjust whenever a palette falls short.
- **Deploy from day one.** Putting a preview live early would have let me test on real phones much sooner, especially the landscape layout.
- **Merge smaller pieces more often.** I worked across a lot of feature branches. Merging smaller changes more often would have kept `main` closer to what I was building.

What challenges did you encounter, and how did you overcome them?

**1. Opening a shared link without losing the prerendered page**
Shared links like `/?colors=EEE8DF-D8A38C-…` need `useSearchParams`, which opts the page out of static rendering. I wrapped the part that reads the link in `<Suspense>`, with a fallback that renders the default palette. The page still prerenders, and the link's colors take over in the browser.

**2. Making Undo and Redo work with locks**
Restoring the previous palette overwrote colors the user had locked since then. I moved the history into a `useReducer` with `past` / `present` / `future` stacks and passed the current locks to Undo and Redo, so locked colours stay put. Each entry also stores its palette type, so stepping back selects that type again.

**3. Phones held sideways**
Tailwind's breakpoints only go by width, and the phone layout fell apart in landscape. I added a custom variant, `@custom-variant paintbox-landscape (@media (orientation: landscape) and (height <= 30rem) and (width < 64rem))`, which puts the colors beside a narrow rail of controls.

What specific areas of your project would you like help with?

**1. Palette generation – `app/lib/palette.ts`**
Each role has a fixed OKLCH lightness and a max chroma, and out-of-gamut colors get their chroma lowered with a binary search. Is there a better way to keep Text readable on Page than fixed lightness? Would you check the real WCAG contrast ratio instead?

**2. State in `app/components/palette-app.tsx`**
The history (Undo/Redo) lives in a `useReducer`, but the locks are separate `useState`, so Undo and Redo get passed the locks. Would you move the locks into the reducer, or pull the whole thing into a custom hook? The component has grown large.

**3. Screen reader testing**
The tabs, palette type radio group, and Copy palette menu follow the WAI-ARIA patterns, but I've mostly tested them with the keyboard. If you use a screen reader, does anything sound wrong or confusing?

Code

CodeDesign comparison

### Please log in to post a comment

Log in with GitHub

## Community feedback

No feedback yet. Be the first to give feedback on Cosmic Ocean’s solution.

## Join our Discord community

Join thousands of Frontend Mentor community members taking the challenges, sharing resources, helping each other, and chatting about all things front-end!

Join our Discord
