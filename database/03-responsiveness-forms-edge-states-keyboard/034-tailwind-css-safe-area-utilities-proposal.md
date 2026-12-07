# Proposal: built-in safe-area utilities for fullscreen web apps · tailwindlabs/tailwindcss · Discussion #20200 · GitHub

1. tailwindlabs
2. tailwindcss

## Repository navigation

- Code
- Issues41 (41)
- Pull requests89 (89)
- Discussions
- Actions
- Security and quality
- Insights

More items

# Proposal: built-in safe-area utilities for fullscreen web apps #20200

riderx
started this conversation in
Ideas

Proposal: built-in safe-area utilities for fullscreen web apps

[

riderx](/riderx)

Jun 4, 2026
2 comments

Return to top

Discussion options

### Uh oh!

There was an error while loading. Please reload this page.

Quote reply

## riderx Jun 4, 2026

|  |
| --- |
| Related PR: #19921  That PR was closed because this is a significant API addition and should be discussed before implementation. Opening this discussion to agree on the right shape before sending another PR. Problem Tailwind has great primitives for spacing, inset positioning, scroll padding/margin, and modern viewport units like `dvh`/`svh`/`lvh`, but it does not currently have a first-class way to use the platform safe-area insets:  ``` env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left) ```  Those values are necessary when a web UI is allowed to use the full device viewport. This affects:   - installed PWAs using `display: fullscreen` or app-like standalone display modes - iOS/Safari layouts using `viewport-fit=cover` - Capacitor, Cordova, Ionic, and other native shells where the WebView can render under the status bar, navigation bar, notch, camera cutout, or home indicator - Android edge-to-edge apps where system bars overlay the WebView   Without safe-area utilities, Tailwind users have to repeatedly write custom CSS or install a larger UI library/plugin only to get a small set of layout primitives. Libraries like Ionic/Konsta-style mobile UI kits commonly include safe-area helpers because the problem is not component-specific; it is a viewport layout primitive. Why this matters in practice In a fullscreen WebView or PWA, regular Tailwind utilities can place UI behind unsafe screen areas:  ``` <header class="fixed top-0 inset-x-0 h-14 px-4">   ... </header>  <main class="h-dvh overflow-y-auto">   ... </main>  <footer class="fixed bottom-0 inset-x-0 h-16 px-4">   ... </footer> ```  On devices with notches, rounded corners, system gesture areas, or overlaid status/navigation bars, this often needs extra CSS:  ``` .pt-safe {   padding-top: env(safe-area-inset-top); }  .pb-safe {   padding-bottom: env(safe-area-inset-bottom); }  .h-dvh-safe {   height: calc(100dvh - (env(safe-area-inset-top) + env(safe-area-inset-bottom))); } ```  The need is even stronger when an element already has design spacing and also needs the safe inset:  ``` <header class="pt-safe-4 px-safe-4">   ... </header> ```  Expected output could be:  ``` .pt-safe-4 {   padding-top: calc(env(safe-area-inset-top) + var(--spacing-4)); }  .px-safe-4 {   padding-left: calc(env(safe-area-inset-left) + var(--spacing-4));   padding-right: calc(env(safe-area-inset-right) + var(--spacing-4)); } ```  This is awkward to maintain manually across padding, margin, inset, scroll-padding, scroll-margin, height, and width utilities. Existing demand This has come up several times already:   - Built in support for safe-area-inset env variables #5396 - "safe" modifier safe-area-inset-\* for iOS and other non-rectangular devices #12536 - Built in safe-area utilities #16938 - Add margin, padding and inset safe area utilities #6366 - Add safe area utilities for mobile app usage #19921   The web platform also treats this as a standard CSS environment value, not a framework-specific workaround:   - MDN `env()` / safe-area inset docs:  - WebKit `viewport-fit=cover` / safe-area guidance:  - MDN PWA `display` modes:  - Capacitor status bar / WebView overlay behavior:   Possible API I am not attached to the exact naming from the PR, but this is the shape I think would cover the real use cases while staying Tailwind-like. Direct safe-area spacing ``` <div class="pt-safe pb-safe px-safe"> <div class="m-safe mt-safe mb-safe"> <div class="scroll-pt-safe scroll-pb-safe"> ```  These would map directly to the relevant `env(safe-area-inset-*)` value. Safe-area plus theme spacing ``` <div class="pt-safe-4 pb-safe-6 px-safe-4"> ```  This would mean "safe inset plus the normal Tailwind spacing value", for example:  ``` padding-top: calc(env(safe-area-inset-top) + var(--spacing-4)); ```  This is the most common app-shell case: preserve normal design spacing, then add the device inset only when it exists. Safe viewport sizes ``` <main class="h-dvh-safe min-h-dvh-safe"> <aside class="w-dvw-safe"> ```  Vertical safe sizes subtract top/bottom safe areas. Width variants are useful in landscape where safe areas are on the left/right edges:  ``` height: calc(100dvh - (env(safe-area-inset-top) + env(safe-area-inset-bottom))); width: calc(100dvw - (env(safe-area-inset-left) + env(safe-area-inset-right))); ``` Optional reset/scope utilities If the implementation uses internal custom properties, reset utilities could make component subtrees easier to control:  ``` <div class="safe-none"> <div class="safe-x-none"> <div class="safe-b-none"> ```  This part is optional, but it helps when a root app shell consumes the safe area and nested components should not double-apply it. Questions for maintainers  1. Is this feature appropriate for core, given that Tailwind already includes viewport-unit utilities and scroll padding/margin utilities? 2. Should the API be direct utilities like `pt-safe` / `pt-safe-4`, or a modifier-like shape such as `safe:pt-4`? 3. For combined spacing, should the math be `calc(env(...) + spacing)` by default, or should there also be a `max(env(...), spacing)` form? 4. Should the first version be limited to padding/inset/viewport sizes to keep scope small, then expand to margin and scroll utilities later? 5. How should Tailwind handle physical vs logical axes here? The platform exposes physical safe-area values (`left`/`right`), but Tailwind also has logical spacing utilities (`ps`/`pe`).   If maintainers agree on the API direction, I am happy to adapt the closed implementation from #19921 into a smaller PR that matches the chosen shape. |

2
 You must be logged in to vote

❤️
1

All reactions

- ❤️
  1

## Replies: 2 comments

- Oldest
- Newest
- Top

### This comment was marked as spam.

Sign in to view

Comment options

### Uh oh!

There was an error while loading. Please reload this page.

Quote reply

### sss-Mihail-sss Oct 29, 2026

|  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| +1 for safe-area utilities in core. Some input on open question 3 (`calc()` vs `max()`), from a production app (Next.js 16 + Tailwind v4, an internal LMS used on phones and desktops).  **Our use case.** We set `viewport-fit=cover`, so page chrome has to clear the notch and the home indicator: the auth pages' column, an app shell header and content, a toast viewport and a mobile navigation drawer. We currently define these ourselves with `@utility`:  ``` @utility pt-safe {   padding-top: env(safe-area-inset-top); } @utility pt-safe-* {   padding-top: max(calc(var(--spacing) * --value(number)), env(safe-area-inset-top)); } /* … the same for p, px, py, pr, pb, pl, top, right, bottom, left */ ```  **Why `max()` is the default we reach for.** For page chrome the intent is almost always "the usual spacing, but never less than the inset": `pt-safe-4` should be 1rem on a desktop and on a phone without a notch, and grow only when the inset is bigger. With `calc()` the same class becomes 1rem + 47px on an iPhone, so layouts that look right on desktop get a large extra gap on phones, and people go back to `pt-[max(1rem,env(safe-area-inset-top))]`. Adding the inset on top of the spacing is the right thing for floating elements (a FAB or a toast that should sit 1rem above the home indicator), but that's the rarer case in our code.  **Suggested API.** Both, with `max()` as the shorter name:   | Class | CSS | | --- | --- | | `pt-safe` | `env(safe-area-inset-top)` | | `pt-safe-4` | `max(--spacing(4), env(safe-area-inset-top))` | | `pt-safe-offset-4` | `calc(--spacing(4) + env(safe-area-inset-top))` |   This also matches the community plugin `tailwindcss-safe-area` (its `-or-` and `-offset-` variants), so migrating from it would be mechanical.  **Scope.** Padding and inset (`top`/`right`/`bottom`/`left`/`inset-x`/`inset-y`) cover all our cases; viewport sizes (`h-dvh-safe`) and scroll padding would be nice to have. We'd happily switch from our local `@utility` definitions to core ones. |

1
 You must be logged in to vote

All reactions

0 replies

Sign up for free
**to join this conversation on GitHub**.
Already have an account?
Sign in to comment

Category

[💡

Ideas](/tailwindlabs/tailwindcss/discussions/categories/ideas)

Labels

None yet

3 participants
