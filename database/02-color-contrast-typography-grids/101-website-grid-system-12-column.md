# Website Grid System: 12-Column, Containers & Gutters

Get In Touch

- Web Design

# Website Grid System: 12-Column Layouts, Container Widths, and Gutters Explained

Oleksandr Chumak, CEO

Published: November 30, 2026

Updated: November 1, 2026

Scroll

Home » Blog » Web Design » Website Grid System: 12-Column Layouts, Container Widths, and Gutters Explained

A designer hands over a pixel-perfect mockup. The developer builds it. Somewhere between Figma and the browser, columns stop lining up, gutters shrink on tablets, and the content stretches across a 27-inch monitor like a bedsheet. Nearly every time, the cause is the same: nobody agreed on the grid.

This guide is the reference for the grid itself: what a website grid system is, why the 12-column grid became the default, which container widths and gutter values real frameworks use, and how to make Figma, CSS, and WordPress agree. For the breakpoint values that decide when the grid changes, see our guide to responsive breakpoints.

**Quick answer:** A website grid system is a set of columns, gutters, and margins that every element on a page snaps to. The standard is a 12-column grid inside a centered container of roughly 1140 to 1320 px on desktop, with 16 to 32 px gutters. Twelve divides evenly by 2, 3, 4, and 6, so it supports almost any layout.

## What Is a Website Grid System?

A website grid system is the invisible structure of columns, gutters, and margins that controls where content sits on a page. A web design grid aligns elements, sets repeatable proportions, and gives developers one set of numbers to build from.

Four parts make up every grid:

- **Container:** the box that holds the grid and caps its maximum width.
- **Columns:** the vertical tracks content spans across.
- **Gutters:** the gaps between columns.
- **Margins:** the space between the container edge and the viewport edge.

**Expert take:** The most expensive layout bugs we see are grids that were never written down. The designer used 24 px gutters, the theme defaulted to 30, and every page needed a fix. We now ask for the grid spec before writing CSS.

## Why 12 Columns? The Math Behind the 12 Column Grid

The 12 column grid dominates because 12 has more even divisors than any smaller number you would use for a page. It splits into halves, thirds, quarters, and sixths without fractions.

| Columns | Divides into | Typical use |
| --- | --- | --- |
| 12 | 1, 2, 3, 4, 6, 12 | Desktop, the default in Bootstrap and most themes |
| 8 | 1, 2, 4, 8 | Tablet layouts in many design systems |
| 4 | 1, 2, 4 | Mobile layouts |

A 12-column grid gives you full width (12), two halves (6+6), three thirds (4+4+4), a content area with a sidebar (8+4 or 9+3), and four quarters (3+3+3+3). Many design systems also change the column count by screen size, commonly 4 columns on phones, 8 on tablets, and 12 on desktop. The grid does not shrink, it reduces.

**Expert take:** We almost never build 16 or 24 column grids for marketing sites. They add flexibility nobody uses and slow design reviews. Twelve columns covers what clients actually ask for.

## Container Width by Breakpoint: Bootstrap vs Tailwind vs Custom

The container width is the maximum width your grid is allowed to reach. Below that width the container usually fills the screen minus margins. Above it, the container stops growing and centers itself.

Bootstrap and Tailwind take different approaches, and the difference trips people up when they switch.

| Breakpoint tier | Bootstrap 5 container | Tailwind CSS container |
| --- | --- | --- |
| sm | 540 px (from 576 px viewport) | 640 px |
| md | 720 px (from 768 px viewport) | 768 px |
| lg | 960 px (from 992 px viewport) | 1024 px |
| xl | 1140 px (from 1200 px viewport) | 1280 px |
| 2xl / xxl | 1320 px (from 1400 px viewport) | 1536 px |

Bootstrap fixes the container slightly narrower than the breakpoint, which leaves room for the side margins. Tailwind sets the container’s `max-width` equal to the breakpoint, so on a screen exactly 1280 px wide the content touches both edges unless you add padding. Tailwind also does not center the container or pad it by default, so you add `mx-auto` and `px-4` yourself.

Outside the frameworks, two custom widths are common: **1200 px** for a traditional desktop container and **1440 px** for wide, image-led layouts. Most marketing sites land between 1140 and 1320 px because lines of text longer than that become hard to scan.

If you want the exact breakpoint values that trigger each container size, they are covered in responsive breakpoints. For page, screen, and viewport sizes in general, see website dimensions.

**Expert take:** We recommend 1200 px for content sites and 1320 to 1440 px only for image-led designs. What matters more is the max-width of the text column inside the container.

## Gutter Width and Margins: The Numbers That Work

Gutter width is the space between columns. Margin is the space between the container and the screen edge. Both scale up as the screen grows, because bigger screens can afford more air.

| Device | Columns | Gutter | Side margin |
| --- | --- | --- | --- |
| Mobile (under 640 px) | 4 | 16 px | 16 px |
| Tablet (640 to 1023 px) | 8 | 24 px | 24 px |
| Desktop (1024 px and up) | 12 | 24 to 32 px | 32 px or auto |

The 16 / 24 / 32 progression comes straight from an 8-point spacing scale, where every value is a multiple of 8. Bootstrap’s default gutter is 24 px (1.5 rem), applied as 12 px of padding on each side of a column. If your design uses 8-point spacing, your grid should too.

**Expert take:** The most common handoff mismatch we see is the gutter. Figma shows 24 px between columns, but the developer applies 24 px padding to each column, producing a 48 px gap. Always confirm whether a number means “space between” or “padding inside.”

## Column Math: How Spans Become Pixels

Column width is not a guess. For a container with `n` columns and gutter `g`, each column is `(container − (n − 1) × g) ÷ n`. For a 1200 px container, 12 columns, and 24 px gutters:

- Column width: (1200 − 11 × 24) ÷ 12 = **78 px**
- A span of `k` columns: k × 78 + (k − 1) × 24

| Span | Calculation | Width |
| --- | --- | --- |
| 3 columns | 3 × 78 + 2 × 24 | 282 px |
| 4 columns | 4 × 78 + 3 × 24 | 384 px |
| 6 columns | 6 × 78 + 5 × 24 | 588 px |
| 8 columns | 8 × 78 + 7 × 24 | 792 px |
| 9 columns | 9 × 78 + 8 × 24 | 894 px |
| 12 columns | 12 × 78 + 11 × 24 | 1,200 px |

A span includes the gutters inside it. Two six-column blocks equal 588 + 24 + 588 = 1,200 px, exactly the container.

## Fluid vs Fixed Grids

A **fixed grid** uses pixel widths at each breakpoint. The container jumps from 720 to 960 to 1140 px as the screen grows, and sits centered in between. A **fluid grid** uses percentages or fractional units, so columns stretch smoothly with the viewport until a max-width caps them.

Fixed grids are predictable and suit marketing sites with strict brand layouts, but they waste space between breakpoints. Fluid grids suit apps and editorial pages, but line lengths get awkward on wide screens.

Most modern sites are a hybrid: a fluid grid with a `max-width` container. Columns resize smoothly, then stop growing at 1200 to 1320 px.

## CSS Grid vs Flexbox vs Framework Grids

All three can build a 12-column layout. They are good at different jobs.

| Approach | How it works | Strength | Weakness |
| --- | --- | --- | --- |
| CSS Grid | Two-dimensional tracks defined once on the parent | True rows and columns, `gap` for gutters, minimal markup | Needs deliberate fallbacks only for very old browsers |
| Flexbox | One-dimensional rows that wrap | Great for components and unknown item counts | Items in different rows do not align to shared columns |
| Framework grid | Bootstrap or Tailwind classes built on Flexbox or Grid | Fast, familiar, consistent across a team | Extra class names, defaults you have to override |

A native 12-column grid in CSS is only a few lines:

```
.grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 24px;
  max-width: 1200px;
  margin-inline: auto;
  padding-inline: 16px;
}
.span-6 { grid-column: span 6; }
```

**Expert take:** For custom WordPress themes we reach for CSS Grid first and Flexbox inside components. Grid keeps the page-level columns honest, and Flexbox handles card rows and navigation. We only bring in a framework grid when the client’s team already works in Bootstrap or Tailwind.

## Vertical Rhythm and the Baseline Grid

Columns control horizontal structure. Vertical rhythm controls spacing between lines and blocks. Pick a base unit, usually 8 px, and make line heights, margins, and padding multiples of it. A 16 px body font with a 24 px line height fits cleanly. For more on type and spacing, see the key elements of a website design.

## Match Your Figma Layout Grid to the CSS

Figma’s layout grid maps almost one-to-one to CSS. Select a frame, add a layout grid, choose **Columns**, and enter these values:

| Figma setting | Value for a 1200 px desktop container | CSS equivalent |
| --- | --- | --- |
| Count | 12 | `repeat(12, 1fr)` |
| Type | Stretch | `1fr` tracks |
| Margin | Set to the side margin (for a 1440 px frame with a 1200 px container, 120) | `padding-inline` or `margin-inline: auto` |
| Gutter | 24 | `gap: 24px` |
| Frame width | 1440 | Viewport at design size |

Create one grid style per breakpoint: 4 columns at 375 px, 8 at 768 px, and 12 at 1440 px. If a developer can read the numbers straight from Figma and type them into the stylesheet, the hand-off stops being an argument. Our Figma to WordPress and PSD to WordPress services start with exactly this grid audit.

**Expert take:** We push back on Figma files with no layout grid applied. It usually means spacing was eyeballed, and eyeballed spacing costs hours in QA.

## How WordPress Block Themes Handle Content and Wide Widths

WordPress block themes do not use 12 columns by default. They use two named widths defined in `theme.json`:

```
{
  "settings": {
    "layout": {
      "contentSize": "720px",
      "wideSize": "1200px"
    }
  }
}
```

- **contentSize** is the default width of blocks, the reading column for posts and pages.
- **wideSize** is the width used by blocks set to “Wide width.” Full-width blocks ignore both and reach the viewport edge.

Columns, Group, and Grid blocks then place content inside these two boundaries. The practical effect: your 12-column design maps to `wideSize`, while text-heavy sections map to `contentSize`.

**Expert take:** On block theme builds we set `wideSize` to the design’s container (usually 1200 px) and `contentSize` to a comfortable reading measure of 680 to 760 px. Editors then get the layout options we designed instead of choosing arbitrary widths per page.

## Common Website Grid Mistakes

- **No grid spec in the handoff.** Columns, gutter, margin, and container are never written down.
- **Designing at one width only.** Without tablet and mobile grids, the developer must invent them.
- **Gutter and padding confusion.** The gap doubles because both sides add space.
- **Ignoring the side margin on mobile.** Content touches the screen edge at 360 px.
- **Breaking the grid for one section.** One-off widths multiply into a design that no longer matches itself.

**Expert take:** Breaking the grid is fine if it is deliberate. What hurts is accidental drift, where nobody can say which grid a section follows.

## Frequently Asked Questions

**What is a website grid system?**

A website grid system is a framework of columns, gutters, and margins that organizes page content into aligned, repeatable layouts. Designers use it to align elements and keep proportions consistent. Developers use the same numbers to write CSS, so what is designed in Figma matches what ships in the browser.

**Why is a 12-column grid the standard?**

Twelve divides evenly by 2, 3, 4, and 6, so a single grid can produce halves, thirds, quarters, and sixths without fractional columns. That flexibility covers sidebars, card rows, and multi-column text layouts. Bootstrap, many WordPress themes, and numerous design systems adopted 12 columns for this reason.

**What is a good container width for a website?**

For most sites, 1140 to 1320 px works well on desktop, with 1200 px the most common custom value. Bootstrap 5 tops out at 1320 px and Tailwind at 1536 px. Keep text columns narrower than the container so lines stay readable.

**What gutter width should I use?**

Use 16 px on mobile, 24 px on tablet, and 24 to 32 px on desktop. These values follow an 8-point spacing scale and match Bootstrap’s 24 px default. Confirm whether the number means space between columns or padding inside each column before building.

**Should I use CSS Grid or Flexbox for my layout?**

Use CSS Grid for page-level columns, because it aligns items across rows and handles gutters through the gap property. Use Flexbox for one-dimensional components such as navigation bars and card rows. Many sites use both together, with a framework grid only when the team already relies on one.

**How do I set container width in a WordPress block theme?**

Define layout.contentSize and layout.wideSize in theme.json, under settings. Content size sets the default block width, usually the reading column. Wide size sets the width for blocks marked “Wide width.” Full-width blocks span the viewport regardless of both values.

## Build on a Grid That Holds Up

A clear grid saves weeks of rework between design and development. If you have a Figma or PSD file and want it built exactly to spec, see our WordPress web design and Figma to WordPress services. For image dimensions that fit your columns, see image sizes for website.

- 12 column grid
- container width
- gutter width
- web design grid
- website grid system

## Tell Us About Your Project

I’m interested in

Web DevelopmentIT Staff AugmentationDedicated Development TeamApplication DevelopmentIT OutsourcingUI/UX DesignWebsite Maintenance Services

Full Name \*

Email \*

Phone \*

Company

How can we help you?

I agree to have Web Help Agency contact me via email, phone, messengers.

I agree to the Privacy Policy. and Terms and Conditions, and I consent to the processing of my personal data in accordance with GDPR regulations.

Thanks you for your request!

We will contact you within **one business day... or *sooner***

Can’t wait?

Call Us +380992471211

Send an email info@webhelpagency.com

## Let’s talk about your project

Fill out the form, and we will respond within one business day.

Full Name \*

Email \*

Phone \*

Company

How can we help you?

I agree to have Web Help Agency contact me via email, phone, messengers.

I agree to the Privacy Policy. and Terms and Conditions, and I consent to the processing of my personal data in accordance with GDPR regulations.

Submit Inquiry

## Let’s talk about your project

Fill out the form

- Call Us +380992471211
- Send an email info@webhelpagency.com

Oleksandr and Web Help Agency delivered a custom website with excellent page speed, leaving the client delighted with the engagement.

**Iryna Dubyk**CEO ALLSTARSIT

Thanks you for your request!

We will contact you within **one business day... or *sooner***

Can’t wait?

Call Us +380992471211

Send an email info@webhelpagency.com

#### Alex

Founder

a moment ago

#### Looking for web developers?

Ready to chat? Simply click the button and select your preferred call time.

Let's discuss it
