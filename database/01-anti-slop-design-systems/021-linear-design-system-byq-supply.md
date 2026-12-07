# Linear — Design system | BYQ Supply — Sections crafted, not generated for Webflow, Figma & Framer

OverviewColorsTypographySpacing & shapeSurfacesDo's & don'tsExample prompts

## Linear

From linear.app

Linear is a dark-first product development platform where obsessive craft meets operational clarity. Every surface is near-black, every typographic choice is weight-forward and unhurried, and the rare splashes of color — electric blues, teal accents, amber status dots — emerge from the darkness like system signals rather than decoration. The aesthetic is tool-grade: no gradients for their own sake, no rounded softness that would undercut the precision. This is a workspace that takes building seriously.
The homepage hero pairs an enormous, slightly luminous display typeface against a void-black canvas, letting the product UI screenshots do the atmospheric heavy lifting. The customers page introduces bold full-bleed thumbnail colors (cobalt, violet, acid yellow) that pop against the surrounding darkness — a deliberate contrast strategy that signals brand trust without breaking the monochrome discipline of the shell.

### Colors

Canvas

Abyss

Pure black fill. Used for overlays, modal backdrops, and any element requiring maximum depth.

Void Black

Page canvas & deepest surface. The declared theme color; forms the true background of every page and the navbar at scroll.

Carbon Lift

Elevated card surface. Slightly lifted panels and sidebar containers sit at this tone.

Cold Border

Navigation dividers & subtle borders. The 1px vertical separator between nav sections and footer rule.

Graphite Layer

Depth accent & secondary surface. Used for deeper inset regions and secondary icon fills.

Ink

Star White

Primary text & logo fill. Headlines, navigation labels, and the wordmark render at full white.

Silver Mist

Secondary body text. Subheadings, card captions, nav secondary items, and dimmed link states.

Accent

Ion Teal

Inline accent & icon highlight. Teal used on feature icons, Gantt bar accents, and status indicators in the product UI.

Signal Blue

Brand accent & CTA fill. The electric cobalt seen in customer card thumbnails and product UI progress bars.

State — utility only

Amber Mark

Status & milestone marker. Diamond milestone icons and warning-adjacent states on the roadmap timeline.

### Typography

Precision Gothic

The quick brown fox jumps

Primary typeface for all UI text — navigation, body, headings, and display. Rendered with tight letter-spacing at large sizes and slightly relaxed at small sizes to maintain legibility.

### Spacing & shape

Purpose

Value

Density

`comfortable`

Max width

`1280px`

Section gap

`96px`

Card padding

`16px`

Element gap

`24px`

#### Spacing scale

Purpose

Value

--spacing-2

`2px`

--spacing-4

`4px`

--spacing-8

`8px`

--spacing-12

`12px`

--spacing-16

`16px`

--spacing-20

`20px`

--spacing-24

`24px`

--spacing-28

`28px`

--spacing-32

`32px`

--spacing-40

`40px`

--spacing-48

`48px`

--spacing-64

`64px`

--spacing-80

`80px`

--spacing-96

`96px`

--spacing-128

`128px`

#### Border radius

`tags``6px`

`cards``10px`

`sharp``0px`

`small``6px`

`inputs``8px`

`medium``8px`

`modals``12px`

`buttons``160px`

### Surfaces

Step from canvas (level 1) to lifted (level 2) to inset depth (level 3), then invert into the dark levels for full-bleed sections. Hex codes and roles live in the *Colors* section above; this ladder shows the layering only.

Level 1Void Canvas

Level 2Carbon Lift

Level 3Graphite Layer

Level 4Ash Highlight

### Do's and don'ts

- Use #08090a as the global page background on every surface — never substitute a lighter dark gray as the base canvas; the depth is intentional.
- Apply the 160px border-radius pill shape to all primary action buttons (Sign up, Get started) to maintain the distinctively rounded CTA aesthetic.
- Render hero and display headings at weight 700 with letter-spacing of −0.04em; the tight tracking is load-bearing for Linear's precision identity.
- Use white (#ffffff) at full opacity only for primary labels and headlines; secondary and tertiary text must step down through silver-mist (#b0b0b0) and graphite tones to maintain the luminance hierarchy.
- Introduce brand accent colors (signal blue, ion teal) exclusively on functional elements — progress bars, status badges, icons, and CTA fills — never as decorative background fills.
- Apply backdrop-filter blur to the fixed navigation header when it becomes opaque on scroll, preserving the layered depth aesthetic.
- Keep card borders at 1px with low-opacity white (≈ 8% opacity) so edges read as light-catching rather than hard lines against dark backgrounds.

- Never place white text directly on the carbon-lift (#1a1a1a) surface without verifying WCAG AA contrast — the delta is narrow; use silver-mist for secondary labels at this level.
- Do not round cards or modal containers past 12px; the 160px pill is reserved for buttons only, and over-rounding panels would destroy the precise, tool-grade character.
- Avoid saturated brand colors as full-bleed section backgrounds in the marketing shell — these appear only in customer-logo thumbnail contexts where they are framed and isolated.
- Do not set body copy weight below 400 or above 500; the font scale relies on size and tracking for hierarchy, not weight inflation.
- Never use a light-mode background (#ffffff or near-white) as a primary canvas — Linear is unambiguously dark-first; a light variant must preserve all token relationships in reverse.
- Do not add decorative drop shadows to inline text or navigation labels; shadows are reserved for floating surfaces (modals, dropdowns, cards) only.
- Avoid mixing more than two accent hues in a single view; the restraint of the palette is the brand — adding a third accent color reads as UI noise rather than intentional signal.

### Example prompts

Hero section redesignCopy

"Design a hero section for a dark-canvas SaaS product page using #08090a background, white 72px display heading at −0.04em tracking, secondary subheading in #b0b0b0, and a pill-shaped CTA button with 160px border-radius in #ffffff with #08090a text. No decorative gradients."

Customer story card gridCopy

"Create a three-column card grid on a #08090a page background. Each card has a full-bleed brand-color thumbnail image (use bold flat colors: cobalt #3b63f7, violet #5b5bd6, yellow #c8e000), followed by a white 16px headline and a #b0b0b0 14px caption with an inline arrow link. Cards have 10px border-radius and no visible drop shadow."

Roadmap UI panelCopy

"Render a dark product UI panel at #1a1a1a surface color with a left sidebar listing project initiatives in white 14px text and numeric badges in #b0b0b0. The main area shows a Gantt-style horizontal timeline with progress bars in #3b63f7 and milestone diamonds in #e8a838. All borders are 1px at rgba(255,255,255,0.08)."

Navigation barCopy

"Build a fixed top navigation bar with a #08090a background (with backdrop blur), the Linear wordmark in white on the left, center nav links in #b0b0b0 at 14px with white on hover, and a right-side pill button (160px radius, white fill, black label) labeled 'Sign up'. Include a 1px bottom border at rgba(255,255,255,0.08) that only appears on scroll."

DESIGN.mdtokens.jsontheme.cssvariables.css

```
# Design System Guide

> Unlock the template to access the full design system.

## Brand voice

A short paragraph describing the brand voice, mood, and visual

principles that anchor the system. Tone, cadence, and intent.

## Colors

| Token        | Hex      | Role                                  |

| ------------ | -------- | ------------------------------------- |

| canvas-1     | #xxxxxx  | Page background, large surfaces       |

| canvas-2     | #xxxxxx  | Lifted surfaces, cards                |

| canvas-3     | #xxxxxx  | Inset wells, depressed states         |

| ink-1        | #xxxxxx  | Primary body text                     |

| ink-2        | #xxxxxx  | Secondary text, labels                |

| ink-3        | #xxxxxx  | Tertiary text, hints                  |

| accent-1     | #xxxxxx  | Primary brand accent                  |

| accent-2     | #xxxxxx  | Secondary accent                      |

| state-ok     | #xxxxxx  | Success, confirmations                |

| state-warn   | #xxxxxx  | Warnings                              |

| state-err    | #xxxxxx  | Errors, destructive actions           |

## Typography

- **Display** — heading scale, used for hero text and section titles.

- **Body** — primary reading text, optimized for paragraphs.

- **Mono** — code, data, and tabular numerals.

```

display: 32px / 40px / 48px / 64px / 80px

body:    14px / 16px / 18px

mono:    12px / 14px

```

## Spacing & shape

Base unit: 4px. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.

Radii: sm (4px), md (8px), lg (12px), xl (20px), full (9999px).

## Surfaces

Layered elevation from canvas → lifted → inset. Surfaces invert in

dark sections for full-bleed contrast.

## Do's and don'ts

- Do use accent-1 sparingly for primary CTAs only.

- Do maintain at least 4.5:1 contrast on body text.

- Don't mix display and body in the same line.

- Don't use state colors for branding.

## Agent prompt guide

Prompts for AI design tools that respect this system.

Includes example prompts for sections, components, and layouts.

# ...

```

Unlock the full style guide

Upgrade to copy

New to design tokens? Read how to use this file→
