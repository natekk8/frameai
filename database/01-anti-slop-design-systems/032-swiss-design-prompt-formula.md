# Swiss Design Prompt Formula for AI Coding — Grid UI Style

Swiss = a strict grid, oversized sans type, and one red accent; typography is the layout, not decoration.

## Style Guidelines & Prompt Formula

- **What is Swiss?** Swiss makes the grid do the work. Name a 12-column grid, a huge sans headline, and a single red mark — nothing else.
- **Elements:** Strict grid, Oversized type, Single red accent
- **Typical colors:** `#FFFFFF`, `#0A0A0A`, `#E30613`
- **Use on:** Portfolios, Studio sites, Docs landing
- **Prompt formula:** `[Component] + Swiss + 12-column grid + Oversized type + One red accent`

## 1. Page (Page Overall)

```text
BUILD

- Build a complete Swiss / International Typographic Style portfolio or studio homepage. Not a card, not an isolated navbar, not a SaaS landing, not tabs.
- Domain from Use on: portfolios and studio sites first; docs landing reuses the grid with a narrower measure. This is a poster, not a product page.

STYLE

- Swiss: strict grid, oversized sans type, one red accent, zero decoration
- Page #FFFFFF. Type #0A0A0A. Accent red #E30613 used once per view. Hairlines 1px #0A0A0A
- border-radius: 0 and box-shadow: 0 everywhere. Depth comes from rules and whitespace only
- One family only: Helvetica Neue, Inter Tight, or Neue Haas Grotesk. Display 64-96px, weight 700, tracking -0.04em. No serif, no Inter

INTERACTION

- Hover turns a title or link #E30613. No lift, no shadow, no scale
- Work rows slide their title 4px right on hover and reveal a 1px red rule
- Focus is a 2px solid #E30613 offset outline, never a glow

MOTION

- Motion is minimal and precise: 160ms ease-out for color and the 4px slide, nothing else
- No parallax, no scroll-triggered reveals, no bounce, no spring
- The red rule slides between tab states; that is the only animated element
- prefers-reduced-motion: instant state changes, no slide

TECHNICAL

- React, Tailwind CSS, restyle shadcn/ui — strip radius and shadows, keep the grid. One homepage route.

DON'Ts

- No border-radius, no box-shadow, no blur, no gradient, no glass
- No second accent color. Red #E30613 appears once or twice, never as a fill for large areas
- No serif type, no Inter, no emoji, no icon set
- Do not center the hero. Do not output only a headline plus two empty cells
- Do not confuse this with Minimal: Minimal is a quiet product surface, Swiss is typography as structure
```

## 2. Card

```text
Build a single Swiss card. Not a page, not a dashboard.

STYLE

- Swiss / International Typographic Style: strict grid, oversized type, one red accent, zero decoration
- Card fill #FFFFFF, radius 0, 1px hairline #0A0A0A. Title #0A0A0A at 28px, weight 700, tracking -0.03em
- Kicker in #E30613, uppercase, 11px, letter-spacing 0.14em. Body #0A0A0A at 14px on a 24px baseline

INTERACTION

- Hover turns the title red #E30613 and slides the text link 4px right. No lift, no shadow

CONSTRAINTS

- No rounded corners, no shadows, no gradients, no second accent color
- No serif, no Inter. Use Helvetica Neue, Inter Tight, or Neue Haas Grotesk — one family only

TECHNICAL

- React, Tailwind CSS, shadcn/ui restyled to this look — not default shadcn
```

## 3. Buttons

```text
Build a Swiss button row only: View work (solid), Archive (outline), Contact (text). Not a card, not a page.

STYLE

- Radius 0 on all three. 1px solid #0A0A0A rules. Stage is #FFFFFF with a visible baseline grid
- View work: fill #0A0A0A, white label, uppercase, 11px, letter-spacing 0.12em
- Archive: fill #FFFFFF, label #0A0A0A, 1px solid #0A0A0A
- Contact: no fill, no border, label #0A0A0A with a 1px #E30613 underline

INTERACTION

- Hover inverts solid to white-on-black and outline to black-on-white. Contact underline extends to full width in 160ms

CONSTRAINTS

- No pills, no shadows, no color other than the one red underline
- Labels are uppercase and small. No Inter

TECHNICAL

- React, Tailwind CSS, restyle shadcn Button — do not keep the default shadcn look
```

## 4. Navbar

```text
Build a Swiss site navbar only. Not tabs, not a page.

STYLE

- Bar fill #FFFFFF with a 1px solid #0A0A0A rule under it, radius 0, no shadow
- Wordmark NORTH at 20px, weight 700, tracking -0.04em, #0A0A0A
- Links Work and Index in #0A0A0A at 13px. The active link is #E30613 with a 1px red rule above it

INTERACTION

- Links turn #E30613 on hover with no underline animation. The bar never lifts or blurs

CONSTRAINTS

- No rounded corners, no blur, no shadow, no second accent
- Max three links. No hamburger, no dropdown

TECHNICAL

- React, Tailwind CSS, restyle shadcn navigation — not default shadcn
```

## 5. Tabs

```text
Build a Swiss Tabs component with three tabs: Work (selected), Index, Contact. Not a navbar, not a page.

STYLE

- Radius 0. Selected tab: label #0A0A0A weight 700 with a 2px solid #E30613 rule above it
- Unselected: label #6E6E73 weight 400, no fill, no box
- Panel: fill #FFFFFF, 1px solid #0A0A0A, 20px padding, body copy on a 24px baseline

INTERACTION

- The red rule slides to the selected tab in 160ms. Unselected labels darken to #0A0A0A on hover. No lift

CONSTRAINTS

- No pills, no soft shadows, no rounded corners, no second color
- No Inter. One type family, two weights

TECHNICAL

- React, Tailwind CSS, restyle shadcn Tabs — do not keep the default shadcn look
```
