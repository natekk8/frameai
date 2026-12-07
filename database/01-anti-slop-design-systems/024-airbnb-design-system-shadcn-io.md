# Airbnb Design System: Rausch, Cereal VF and Soft Corners

1. Home
3. Design
5. Airbnb

# Airbnb Design System

Airbnb's look in one file: Rausch #ff385c used sparingly, Cereal VF at modest weights, 14px rounded surfaces and 33 components for React and AI tools.

Get ProDownload DESIGN.md

- #ff385c
- #460479
- #92174d
- #222222
- #ffffff
- #f7f7f7
- #f2f2f2
- #dddddd
- #e00b41
- #ffd1da

Primary color
:   #ff385c

Typeface
:   Airbnb Cereal VF

Shape
:   Mixed

Base radius
:   14px

Colors
:   23

Type tokens
:   18

Components
:   33

Spacing values
:   9

- Travel & HospitalityCategory · 20 systems
- MarketplacesCategory · 14 systems

## About Airbnb DESIGN.md

Curated by Dov Azencot, updated May 12, 2026. Source airbnb.com (opens in a new tab).

Airbnb's design system is built around one idea: restraint. One brand color (Rausch, #ff385c). One custom typeface (Airbnb Cereal VF). One soft 14px corner on most surfaces. No second accent in the marketing site. The brand leans on photography and white space, not on bold type.

This page packages all of that into a single DESIGN.md file. Inside: 23 colors, 18 type styles, 9 spacing values, 7 corner radii, and 33 components — every piece you need to build something that looks like Airbnb.

Download the file and feed it to Claude, Cursor, or GitHub Copilot. The AI writes React components and Tailwind classes that match Airbnb's voice — not a generic e-commerce theme. Or just use it as a reference for your own work.

### What makes it distinct

5 highlights

1. 1Single accent voltageRausch (#ff385c) used in just 3 of 33 components, never as a secondary
2. 2Modest type weightsDisplay headlines sit at 22–28px / 500–700, not the heavy weights fintech leans on
3. 3Soft 14px base radiusEvery interactive surface is rounded; the only sharp edges are body grid lines
4. 4No dark mode in mainline marketingPhotography and pure white #ffffff canvas carry the visual weight
5. 5One typographically loud momentThe 64px rating display on listing pages, the system's peak trust signal

On this pageColorsTypographyLayoutComponentsIn useFAQDownload

## Live at airbnb.com

Airbnb in production, as captured. Scroll the window to see the whole page.

Visit airbnb.com (opens in a new tab)

airbnb.com

## 23 colors

Airbnb's system runs on #ff385c as its primary voltage, used in 3 of 33 components. Type is set in Airbnb Cereal VF across 18 tokens from 8px to 64px, weights 400–700. Shape language is mixed across 33 components, blending pills, soft rounds, and squarer corners.

### Brand & Accent

Sparing, CTA-only voltage · 7

- primary#ff385c
- primary-active#e00b41
- primary-disabled#ffd1da
- primary-error-text#c13515
- primary-error-text-hover#b32505
- luxe#460479
- plus#92174d

### Surface

Page and card backgrounds · 4

- canvas#ffffff
- surface-soft#f7f7f7
- surface-card#ffffff
- surface-strong#f2f2f2

### Text

Headlines, body, captions · 7

- ink#222222
- body#3f3f3f
- muted#6a6a6a
- muted-soft#929292
- on-primary#ffffff
- on-dark#ffffff
- legal-link#428bff

### Borders & Hairlines

Dividers, outlines, rules · 3

- hairline#dddddd
- hairline-soft#ebebeb
- border-strong#c1c1c1

### Semantic

Status, errors, success, links · 1

- star-rating#222222

### Other

Specialty colors · 1

- scrim#000000

## 18 type tokens

Set in Airbnb Cereal VF across 18 tokens, from 8px to 64px, weights 400–700. Shown in its own stack: where the font isn't installed, the fallback the file names stands in.

- display-xl28px · weight 700 · lh 1.43The quick brown fox jumps over the lazy dog
- display-lg22px · weight 500 · lh 1.18 · tracking -0.44pxThe quick brown fox jumps over the lazy dog
- display-md21px · weight 700 · lh 1.43The quick brown fox jumps over the lazy dog
- display-sm20px · weight 600 · lh 1.2 · tracking -0.18pxThe quick brown fox jumps over the lazy dog
- title-md16px · weight 600 · lh 1.25The quick brown fox jumps over the lazy dog
- title-sm16px · weight 500 · lh 1.25The quick brown fox jumps over the lazy dog
- rating-display64px · weight 700 · lh 1.1 · tracking -1pxThe quick brown fox jumps over the lazy dog
- body-md16px · weight 400 · lh 1.5The quick brown fox jumps over the lazy dog
- body-sm14px · weight 400 · lh 1.43The quick brown fox jumps over the lazy dog
- caption14px · weight 500 · lh 1.29The quick brown fox jumps over the lazy dog
- caption-sm13px · weight 400 · lh 1.23The quick brown fox jumps over the lazy dog
- badge11px · weight 600 · lh 1.18The quick brown fox jumps over the lazy dog
- micro-label12px · weight 700 · lh 1.33The quick brown fox jumps over the lazy dog
- uppercase-tag8px · weight 700 · lh 1.25 · tracking 0.32pxThe quick brown fox jumps over the lazy dog
- button-md16px · weight 500 · lh 1.25The quick brown fox jumps over the lazy dog
- button-sm14px · weight 500 · lh 1.29The quick brown fox jumps over the lazy dog
- link14px · weight 400 · lh 1.43The quick brown fox jumps over the lazy dog
- nav-link16px · weight 600 · lh 1.25The quick brown fox jumps over the lazy dog

## Radii and spacing

7 corner radii and 9 spacing values. Shape language: mixed, on a 14px base radius.

### Radii7

- none0px
- xs4px
- sm8px
- md14px
- lg20px
- xl32px
- full9999px

### Spacing9

- xxs2px
- xs4px
- sm8px
- md12px
- base16px
- lg24px
- xl32px
- xxl48px
- section64px

## 33 components

Each rendered from its tokens (color, type, radius, padding) on Airbnb's own canvas.

- Button Primary

  Button Primarybutton-primary
- Button Primary Active

  Button Primary Activebutton-primary-active
- Button Primary Disabled

  Button Primary Disabledbutton-primary-disabled
- Button Secondary

  Button Secondarybutton-secondary
- Button Tertiary Text

  Button Tertiary Textbutton-tertiary-text
- Button Pill Rausch

  Button Pill Rauschbutton-pill-rausch
- Search Orbsearch-orb
- Icon Button Circleicon-button-circle
- Icon Button Outlineicon-button-outline
- Top Nav

  Top Navtop-nav
- Product Tab Active

  Product Tab Activeproduct-tab-active
- Product Tab Inactive

  Product Tab Inactiveproduct-tab-inactive
- Search Bar Pill

  Search Bar Pillsearch-bar-pill
- Search Field Segment

  Search Field Segmentsearch-field-segment
- Category Strip

  Category Stripcategory-strip
- Category Tab Active

  Category Tab Activecategory-tab-active
- Property Card

  Property Cardproperty-card
- Property Card Photo

  Property Card Photoproperty-card-photo
- Experience Card

  Experience Cardexperience-card
- City Link Block

  City Link Blockcity-link-block
- 4.81

  Rating Display Cardrating-display-card
- Guest Favorite Badge

  Guest Favorite Badgeguest-favorite-badge
- NEW

  New Tagnew-tag
- Amenity Row

  Amenity Rowamenity-row
- Reviews Card

  Reviews Cardreviews-card
- Host Card

  Host Cardhost-card
- Reservation Card

  Reservation Cardreservation-card
- 15

  Date Picker Daydate-picker-day
- 15

  Date Picker Day Selecteddate-picker-day-selected
- Type here…

  Text Inputtext-input
- Footer Light

  Footer Lightfooter-light
- Footer Link

  Footer Linkfooter-link
- Legal Band

  Legal Bandlegal-band

## The system, in use

Airbnb's tokens on the kind of product it builds.

Marketing heroThe homepage: its nav, a headline and the main call to action.

Airbnb

StaysFlightsExperiencesOffers

Sign inBook now

Find your place anywhere in the world

Book flights, stays and experiences, with flexible plans and help around the clock.

Search tripsView deals

AirbnbSearchJ

AllStaysFlightsExperiencesOffers

Trending destinationsSee all

4.9Lisbon$142 night4.9Kyoto$210 night4.9Tulum$168 night4.9Reykjavik$236 night4.9Cape Town$154 night

## Airbnb design system FAQ

Airbnb's tokens, its components and how to use this DESIGN.md in your project.

Colors5Typography5Components2Use it3Brand4

### What are the color tokens in the Airbnb DESIGN.md?

Airbnb's DESIGN.md has 23 color tokens: primary (#ff385c), primary-active (#e00b41), primary-disabled (#ffd1da), primary-error-text (#c13515), primary-error-text-hover (#b32505), luxe (#460479) and 17 more. Every value is a quoted hex you can copy.

### What is Airbnb's primary color hex code?

The color token `primary` is #ff385c, used by 3 components. The surface behind it is `canvas` (#ffffff).

### How do I use Airbnb's colors in Tailwind CSS?

Map the tokens to your CSS variables: `primary` (#ff385c) to `--primary`, `canvas` (#ffffff) to `--background`, `primary-error-text` (#c13515) to `--foreground`. shadcn/ui's Tailwind setup maps them to classes such as `bg-primary` and `text-foreground`, so they then use Airbnb's palette.

### What is Airbnb's primary brand color?

Airbnb's brand color is Rausch — #ff385c, a coral-leaning red somewhere between fuchsia and tomato. It's used sparingly across just three of the system's 33 components: primary CTA buttons, the circular search orb at the right edge of the search bar, and the heart save state on property cards. Most pages are 90% white plus near-black ink, with Rausch acting as the visual voltage that focuses the eye on one action at a time.

### Does Airbnb's design system have a dark mode?

No — Airbnb's public marketing and product surfaces are light-only. Canvas is pure #ffffff, surfaces step through three near-white fills (#f7f7f7, #ffffff card, #f2f2f2 strong), and text is deep ink #222222 rather than pure black. A native dark mode exists in the iOS and Android apps, but it isn't represented in this DESIGN.md, which captures the public web experience.

### What fonts does Airbnb use?

Airbnb's DESIGN.md sets its type in Airbnb Cereal VF. The first family is the one most tokens use.

### What is Airbnb's type scale?

18 type tokens, such as `display-xl`, from 8px to 64px, in weights 400 to 700. Each token carries its family, size, weight, line height and letter spacing.

### What can I use if I don't have Airbnb's font?

Airbnb Cereal VF is Airbnb's main family and may be proprietary or need its own license. Keep the sizes, weights, line heights and letter spacing from the file and swap the family for an open font of similar proportions, such as a font from Google Fonts, set in `--font-sans`.

### What typography does Airbnb use, and what should I use if Cereal isn't available?

Airbnb runs Airbnb Cereal VF, a custom variable typeface licensed only to Airbnb. The spec walks through 18 type tokens at modest weights (400–700), with display headlines deliberately small (22–28px) and a single typographically loud moment — the 64px rating display on listing pages. Inter is the closest open-source substitute; adjust line-heights down by ~2% to match Cereal's slightly tighter cap height.

### Why does Airbnb use such modest display weights?

The brand trusts photography to carry visual weight, not typography. A homepage h1 at 28px / 700 would feel small on a typical SaaS page, but Airbnb tucks it under the search bar and lets the city collage and property cards above it pull the eye. The single loud typographic moment is the listing-page rating display (64px / 700) — rating numbers are a peak trust signal, so they get the loudest treatment in the system.

### Which components does the Airbnb DESIGN.md define?

33 components, among them `button-primary`, `button-primary-active`, `button-primary-disabled`, `button-secondary` and `button-tertiary-text`. Each lists properties such as its background, text color, type token and corner radius as references to the other tokens.

### What corner radius and spacing does Airbnb use?

7 corner radii: none (0px), xs (4px), sm (8px), md (14px), lg (20px) and 2 more. 9 spacing values: xxs (2px), xs (4px), sm (8px), md (12px), base (16px) and 4 more. The file reads as a mix of pills, soft rounds and squarer corners.

### How do I apply the Airbnb design system to a shadcn/ui project?

Copy the color and radius tokens into your `globals.css`: Airbnb's `primary` (#ff385c) becomes `--primary`, and `md` (14px) becomes `--radius`. The shadcn/ui components read those variables, so they change with the file.

### How do I use the Airbnb DESIGN.md with Claude Code or Cursor?

Download Airbnb's DESIGN.md (or copy it as Markdown) and put it in your project, or paste it into the chat. Then ask Claude Code, Cursor or another agent to build a page "in the style of the Airbnb DESIGN.md": it reads the tokens and writes matching components.

### Is the Airbnb DESIGN.md free to download?

Yes. The file is free to download or copy, with no account, from the buttons at the top and bottom of this page. The raw Markdown is also at `/design/airbnb/raw`.

### How was the Airbnb DESIGN.md made?

Airbnb's page describes the look of its public website (www.airbnb.com), curated from what is visible there: the colors, type and components. It is an interpretation.

### Is the Airbnb DESIGN.md official?

No. The Airbnb DESIGN.md describes the look of a public website. It is not official, and Airbnb has not endorsed or reviewed it. The name and logo belong to Airbnb.

### Can I use this DESIGN.md to build my own React marketplace in the Airbnb design system?

Yes — the file is designed to be fed into Claude, Cursor, or any AI tool that reads structured design tokens. The agent will reproduce Airbnb's restraint (single accent, soft radii, modest type) rather than a generic shadcn theme. You can also reference the tokens directly: every color, type style, radius, and spacing value in the spec is a quoted value you can paste into Tailwind config, CSS variables, or your own component library.

### What's missing from this DESIGN.md spec in the Airbnb design system?

A handful of things, documented in the Known Gaps section of the file: hover-state colors (the system has a single subtle elevation lift on cards that's hard to extract reliably), loading skeletons, the search-results map tile style, full input error-state combinations, and the sub-brand palettes for Airbnb Luxe (#460479) and Plus (#92174d), which live on separate sub-domains. The spec captures roughly 95% of the public marketing and product surfaces.
