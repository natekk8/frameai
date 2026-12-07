# Spacing — the rhythm a system runs on | DesignSystems.one

Foundations03 / 11Foundation 3 of 11

02 / System mechanics

# The rhythm a system runs on.

Spacing is the scaffolding nobody sees. Get the scale right and components compose without negotiation. Get it wrong and every layout becomes a fresh argument about half a pixel.

On this pageWhy a scale/The scale/Padding · gap · margin/Density/Responsive/Anti-patterns

01 / Why a scale

## Without a scale, every value is a fresh decision.

A spacing scale is a closed set of values — usually multiples of 4 — that every component is allowed to use. Thirteen values cover the whole product. The constraint is the point: when there are only thirteen choices, no one wastes time on the difference between 13px and 14px, and every component lines up because they all snap to the same grid.

Most modern systems base the scale on **4px** because it’s small enough to handle tight UI (icon padding, dense tables) and divides cleanly into 8, 16, 24, 32 — the values designers reach for anyway. An 8px base is too coarse for fine UI; a 2px base produces too many near-identical options.

Arbitrary

7px

13px

19px

22px

31px

47px

Six near-identical values doing the same job. Maintenance nightmare.

4px scale

8px

16px

24px

32px

48px

64px

Six clearly-distinct steps. Every component knows which to use.

What the scale buys you

- **Visual rhythm.** Multiples of 4 create predictable vertical and horizontal beats. The page reads as a composition, not a collage.
- **Cheap review.** “Snap to the scale” is a one-line code review comment that closes 80% of spacing debates.
- **Refactor without redesign.** Change one token and every component re-spaces consistently. No more grep for 13px.

Arbitrary values produce noise. A scale produces signal.

Share image

02 / The scale

## Thirteen values, one rule: snap to the scale.

A canonical 4px-based scale used in production by Tailwind, GitHub Primer, Atlassian, and most modern systems. The values get progressively further apart as you go up — ratio matters more than absolute distance at larger sizes.

Built from one base unit1 unit = 4px

--space-11 × 4 = 4px

--space-22 × 4 = 8px

--space-33 × 4 = 12px

--space-44 × 4 = 16px

--space-66 × 4 = 24px

--space-88 × 4 = 32px

Token

px

rem

Bar

Typical usage

--space-0.5

2

0.125rem

Hairline gaps inside chips, icon adjustments

--space-1

4

0.25rem

Tight icon + text pairings, dense tables

--space-2

8

0.5rem

Between related form fields, button gutters

--space-3

12

0.75rem

Card internal padding, list rows

--space-4

16

1rem

Standard component padding, body line gaps

--space-5

20

1.25rem

Tight section gaps, popover padding

--space-6

24

1.5rem

Section padding, card outer margins

--space-8

32

2rem

Between component groups in a layout

--space-10

40

2.5rem

Large gaps inside hero sections

--space-12

48

3rem

Major content blocks, vertical rhythm

--space-16

64

4rem

Page sections on desktop

--space-20

80

5rem

Hero sections, full-bleed editorial

--space-24

96

6rem

Page top/bottom on marketing sites

**Why the gaps widen.** Past 32px the eye stops telling 36 from 40 apart, so the 4px steps that earn their keep at small sizes just add noise at large ones. The jumps double as the scale climbs — 8px through the middle (24 → 32 → 40 → 48), then 16px at the top (48 → 64 → 80 → 96).

03 / Padding · gap · margin

## The three spacing tools that aren’t interchangeable.

They feel the same in Figma. They aren’t the same in code. Picking the right one is the difference between a component that composes anywhere and one that needs a special-case wrapper.

Padding

content

### Inside an element

The cushion between an element’s border and its content. The component owns it.

padding: var(--space-4)

**Use for:** Button height, card breathing room, input fields. Anything the component should always have, regardless of where it’s placed.

Gap

a

b

c

### Between siblings

Space between children of a flex or grid container. The parent owns it.

display: flex; gap: var(--space-4)

**Use for:** Rows of buttons, lists of cards, form fields. Modern default — no margin-collapse bugs, no last-child overrides.

Margin

element

### Around itself (rare)

Space an element pushes against its surroundings. Collapses, leaks, hard to reset.

margin-top: var(--space-4)

**Use for:** Long-form prose where the parent can’t set gap. Otherwise prefer gap or padding — margin is the source of most spacing bugs.

Heuristic

Components own **padding**. Layouts own **gap**. **Margin** is a last resort, mostly inside prose (Markdown, blog posts) where the parent has no idea what’s coming next.

04 / Density

## One scale, three densities.

The scale stays the same — what changes is which steps the components reach for. Dashboards need to fit more on screen; marketing sites need to breathe. A density mode multiplier lets the same component work in both contexts.

### Compact

×0.75

Row height

32px

Padding (y / x)

8px / 12px

Data tables, dashboards, financial UIs — context where users scan dense rows.

### Comfortable

×1.0

Row height

44px

Padding (y / x)

12px / 16px

Default web app surfaces, settings pages, content editing.

### Spacious

×1.25

Row height

56px

Padding (y / x)

16px / 24px

Marketing sites, onboarding, anything tapped by thumbs on mobile.

Same list, three densities

Compact×0.75

Ada Lovelaceadmin

Grace Hopperadmin

Alan Turingadmin

row padding 6px · gap 8px

Comfortable×1.0

Ada Lovelaceadmin

Grace Hopperadmin

Alan Turingadmin

row padding 12px · gap 12px

Spacious×1.25

Ada Lovelaceadmin

Grace Hopperadmin

Alan Turingadmin

row padding 18px · gap 16px

One component, one data set — only the spacing multiplier changes. Compact fits three more rows on screen; spacious gives thumbs room to tap. The scale never moves; the steps the row reaches for do.

05 / Responsive

## The scale shrinks at small widths.

Section gaps that read as elegant at 1440px feel like dead air at 375px. Reduce macro-spacing (page sections, hero padding) on mobile; leave micro-spacing (inside components) alone — a button still needs the same cushion.

Token

Mobile

Tablet

Desktop

Page gutter

16px

32px

48px

Section padding

32px

64px

96px

Hero padding

48px

80px

128px

Card padding

16px

20px

24px

Component gap

16px

16px

16px

Inline gap

8px

8px

8px

MobileTabletDesktop

Page gutter

16px

32px

48px

Section padding

32px

64px

96px

Hero padding

48px

80px

128px

Card padding

16px

20px

24px

Component gap

16px

16px

16px

Inline gap

8px

8px

8px

**Notice the bottom two rows.** Component gap and inline gap don’t change across breakpoints — they belong to the component, not the page. Only page-level spacing scales with viewport.

06 / Anti-patterns

## Three things every team does first, and shouldn’t.

None of these are obscure — they’re the first three problems every system finds when it runs a token sweep.

01

### Arbitrary values

Avoid

`padding: 13px`

Prefer

`padding: var(--space-3)`

Once one component uses 13px, the next uses 14px, and the system has no rhythm. Snap every value to the scale or extend the scale — never invent in place.

02

### Mixing padding and margin

Avoid

`Card has margin-bottom: 24px`

Prefer

`Card sits inside a flex/grid with gap: 24px`

Margin collapses, fights with siblings, and breaks composition. Modern layouts (flex + grid) let the parent own the spacing — children stay margin-free and reusable.

03

### Spacing as decoration

Avoid

`Add 80px between every section because it looks empty`

Prefer

`80px when sections are conceptually unrelated; 48px when they're a series`

Whitespace communicates relationships. Equal spacing between everything tells the eye nothing — vary the rhythm to signal hierarchy.

Continue

## Spacing is one scale. layout is what you do with it.

Once the spacing tokens are locked, layout decides how they compose at the page level — grids, breakpoints, container widths, and the responsive patterns every product surface repeats.

Read the layout foundationGenerate spacing tokens

Written by

Kiryl Zhukouski

Design Leader & Founder

Follow on LinkedInMore about me

PreviousTypographyNextLayout
