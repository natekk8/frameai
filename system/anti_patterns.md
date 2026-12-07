# FRAME — 65 UI/UX, MOTION & AI-SLOP ANTI-PATTERN CATALOG

Every item pairs a banned/harmful pattern with its **measurable engineering metric** and **required replacement**. Used in `DESIGN_CRITIQUE` and `BLUEPRINT_HANDOFF` self-audits.

---

## A. AI-Slop Visual Clichés (01–12)
1. **Purple-Blue-Pink Mesh Gradient Hero** — Signal of unstyled generator output (`Slop Score +30%`) → Use intentional neutral obsidian (`oklch(0.14 0.01 260)`) or warm paper (`oklch(0.98 0.005 85)`) with 1 accent.
2. **Unpaired Bare `Inter` Everywhere** — Zero typographic hierarchy signal (`Slop Score +25%`) → Pair distinct display/body or grotesque + `JetBrains Mono` (`tabular-nums`).
3. **Symmetrical 3-Column Icon-in-Circle Feature Triptych** — Equal visual weight hides priority (`Slop Score +20%`) → Asymmetric bento/editorial layout (`2x` primary card + secondary rows).
4. **Decorative Left Accent Border on Cards** — Adds visual clutter without hierarchy → Use 1px hairline border (`border-white/[0.08]`) and `ΔL ≈ 0.040` surface luminance step.
5. **Neon Glow & Heavy `shadow-2xl` on Dark Surfaces** — Unnatural light physics on dark canvases → Hairline borders + subtle top inner highlight or luminance stepping.
6. **Fake KPI Sparklines & Vanity Stat Cards** — Increases cognitive load without actionable insight → Show only real, decision-driving metrics with comparison period & `tabular-nums`.
7. **Gradient Pill CTA Buttons Everywhere** — Dilutes primary action hierarchy → Single solid high-contrast primary CTA (`Lc >= 75`); secondary outline/ghost.
8. **Generic Marketing Copy ("Unlock / Revolutionize / Elevate")** — Destroys product credibility → Concrete capability statements and real UI previews.
9. **Glassmorphism Under Dense Content Cards** — Reduces text contrast below `APCA Lc 60` and hurts GPU fill-rate → Restrict `backdrop-blur` strictly to floating chrome (overlays, command bar, sticky header).
10. **Emoji as Structural UI Icons** — Cross-OS rendering inconsistency & amateur tone → Unified SVG icon set (`Lucide`) optically aligned to text cap-height.
11. **Unnecessary Numbered Section Badges (`01 / 02 / 03` + monospace pills)** — Overused AI template cliché → Use typographic scale and whitespace instead of decorative tags.
12. **Accent Italic Span Inside Every Hero Headline** — Predictable template trope → Achieve emphasis via weight, tracking (`-0.03em`), or spatial contrast.

## B. Color, Contrast & Dark Mode (13–23)
13. **Pure `#000000` Dark Mode Canvas** — Extreme halation and zero depth headroom below base → Use `#090A0D` / `oklch(0.14 0.01 260)` base with `+0.040 L` steps per elevation layer.
14. **Pure `#FFFFFF` Text on Pure `#000000`** — Causes astigmatic halation (`Lc > 104` glare) → Use off-white `oklch(0.95 0.005 260)` (`Lc 85–95`).
15. **HSL/RGB Uniform Lightness Scales** — Perceptual luminance collapses across hues (yellow vs blue) → Use `OKLCH` keeping perceptual `L` consistent and adjusting `C` for Helmholtz–Kohlrausch.
16. **Low-Contrast Placeholder/Muted Text (`< 4.5:1` / `APCA Lc < 45`)** — Fails WCAG 1.4.3 / unreadable on mobile glare → Enforce `WCAG >= 4.5:1` and `APCA Lc >= 75` (body), `Lc >= 45` (muted/placeholder).
17. **Color-Only Status Encoding (Red/Green Dots Only)** — Fails WCAG 1.4.1 for 8% male deuteranopia/protanopia → Always pair color with icon, label, or pattern.
18. **Non-Text UI Controls `< 3:1` Contrast** — Fails WCAG 1.4.11 (`input` borders, switches, focus rings) → Enforce `>= 3:1` boundary/state contrast.
19. **Invisible or Removed `outline: none` Focus Indicator** — Fails WCAG 2.4.7 / 2.4.13 keyboard navigation → Enforce `>= 2px` offset focus ring with `>= 3:1` contrast via `:focus-visible`.
20. **Saturated Primary Accents Filling Large Cards** — Visual fatigue & contrast collapse → Limit primary accent to `< 10%` of viewport area (CTAs, active states).
21. **Unmapped Out-of-Gamut P3 `OKLCH` Values** — Silent clipping/hue shift on sRGB screens → Clamp/gamut-map chroma for sRGB fallback or scope P3 via `@media (color-gamut: p3)`.
22. **Inverted Light-Mode Shadows in Dark Mode** — Black shadows disappear on dark backgrounds → Replace drop shadows with `1px` crisp surface borders and surface luminance steps.
23. **Rainbow / Non-Perceptual Chart Palettes** — Confuses sequential/diverging data & colorblind users → Use Okabe-Ito / Viridis / OKLCH-spaced categorical palettes (`ΔE` separated).

## C. Typography, Spacing & Geometry (24–34)
24. **Pure `vw` Fluid Font Sizing (`font-size: 4vw`)** — Fails WCAG 1.4.4 (blocks 200% browser zoom) → Use `clamp(minRem, calc(baseRem + slopeVw), maxRem)`.
25. **Proportional Numerals in Tables, Timers & KPIs** — Horizontal jitter on live updates → Enforce `font-variant-numeric: tabular-nums`.
26. **Unbounded Line Measure (`> 75ch`)** — High eye-tracking fatigue across wide screens → Cap prose containers at `60ch–70ch`.
27. **Default Line-Height on Large Display Headings (`1.5`)** — Separates multi-line headings into disconnected lines → Use `1.05–1.15` line-height and `-0.02em` to `-0.04em` tracking on headings.
28. **Equal Border-Radius on Nested Containers (`outer = 12px, inner = 12px`)** — Creates optical pinching at corners → Enforce concentric radii: `inner = max(0px, outer - inset)`.
29. **Arbitrary Pixel Spacing (`13px`, `19px`, `27px`)** — Breaks visual rhythm → Strict 4px/8px spatial scale (`4, 8, 12, 16, 24, 32, 48, 64`).
30. **Optical Misalignment of Button Text / Icons** — Cap-height sits low due to font ascender/descender box → Use `text-box-trim: trim-both; text-box-edge: cap alphabetic;` with clean flex fallback.
31. **Missing `min-w-0` on Flex/Grid Children with Truncation** — Long strings/emails blow out container width (`overflow-x`) → Add `min-w-0` + `truncate` or `overflow-wrap: anywhere`.
32. **Equal Margins Inside & Between Groups** — Violates Gestalt Law of Proximity → Tighter internal spacing (`8–12px`) than external group separation (`24–32px`).
33. **Wall-of-Text Without Visual Anchors** — Overwhelms working memory → Chunk into scannable headings, short lists, and clear hierarchy.
34. **Mixed Border Radii Styles Within Same Component Family** — Breaks system cohesion → Lock consistent corner geometry per archetype (`0px` Swiss vs `8–16px` Workspace/Consumer).

## D. Responsiveness, Mobile & Ergonomics (35–44)
35. **Touch Targets `< 44×44pt` (iOS) / `< 48×48dp` (Android) / `< 24×24px` (WCAG 2.5.8)** — Causes high tap error rate (Fitts's Law) → Minimum `44px` mobile hit area (can extend via padding).
36. **100vh Mobile Fullscreen Containers** — Clips behind iOS/Android dynamic browser toolbars → Use `100dvh` / `svh` + `env(safe-area-inset-*)`.
37. **Desktop Horizontal Data Tables Squeezed on `< 640px`** — Forces awkward two-axis scrolling → Collapse to stacked key-value cards or prioritized sticky-column view.
38. **Primary Mobile Actions Placed at Top Corners** — Outside natural one-handed thumb zone → Place primary mobile navigation/actions in bottom bar or bottom sheet.
39. **Hover-Only Interactive Controls / Tooltips** — Completely inaccessible on touch devices & keyboard → Provide explicit tap/focus triggers or visible inline actions.
40. **Desktop-Only Media Queries Ignoring Container Width** — Reusable cards break inside narrow sidebars → Use CSS Container Queries (`@container`) for component responsiveness.
41. **Modal Dialogs Over Bottom Sheets on Mobile** — Harder to reach & dismiss with thumb → Use swipeable `1:1` bottom sheets on `< 768px` viewports.
42. **Zero Safe-Area Handling on Edge-to-Edge Screens** — Home indicator / notch overlaps controls → Pad fixed bars with `env(safe-area-inset-bottom)`.
43. **Scroll Hijacking / Custom Momentum Overrides** — Breaks native OS inertia & induces motion sickness → Preserve native scroll; use CSS `scroll-snap` only when appropriate.
44. **Unthrottled Live Search Without Debounce or Cancel** — Races stale responses & wastes bandwidth → `200–300ms` debounce + `AbortController` + loading indicator.

## E. Forms, Edge States & Keyboard UX (45–55)
45. **Premature Inline Validation on Every Keystroke** — Punishes user while still typing ("Invalid email" at char 2) → **Reward early, punish late**: validate errors `onBlur` / `onSubmit`, clear error immediately `onChange` once valid.
46. **Disabling Submit Button Without Explaining Why** — Leaves user guessing which field failed → Keep submit active or provide explicit summary + `aria-describedby` inline guidance.
47. **Generic Error Messages ("Something went wrong")** — Zero recovery path → State **what failed**, **why**, and **actionable recovery** (Retry / Fix field).
48. **Single Generic Empty State** — Conflates onboarding with empty search → Implement distinct **First-use** (onboarding CTA), **Cleared** (confirmation + undo), **No Results** (reset filters), and **Permission Gate** states.
49. **Full-Page Spinner Replacing Layout During Fetch** — Causes `CLS > 0` and feels slower (NN/G > 1s limit) → Use layout-matched skeleton screens (`> 300ms`) or optimistic UI (`< 100ms`).
50. **Infinite Scroll on Footer-Anchored or Search-Heavy Pages** — Prevents reaching footer & breaks back-button position → Use pagination or explicit "Load More" for discovery/admin tables; virtualize `> 1000` rows.
51. **Non-Functional / Placeholder "Dead" Buttons** — Destroys user trust → Every rendered control MUST have a complete interaction contract or be omitted.
52. **Keyboard Focus Trap Broken in Modals/Drawers** — Tab escapes behind backdrop or user stuck inside → Trap focus in modal, `Esc` closes, restore focus to trigger element on close.
53. **Single-Key Shortcuts Active While Typing in Inputs** — Triggers accidental actions (violates WCAG 2.1.4) → Suppress single-key shortcuts when `input/textarea/contentEditable` is focused, or require modifier (`Cmd/Ctrl+K`).
54. **Missing Confirmation / Undo on Destructive Actions** — Irreversible accidental data loss → Require explicit confirmation dialog (naming the target item) or `5s` Undo toast.
55. **Multi-Page Reloads for Filter/Facet Changes** — Breaks mental flow → URL-synced client/partial updates with clear active-filter chips & "Clear all".

## F. Motion Physics & Rendering Performance (56–65)
56. **Animating Layout Properties (`width`, `height`, `top`, `left`, `margin`)** — Triggers CPU Layout + Paint every frame, dropping below `120 Hz` (`> 8.33 ms`) → Animate **only** GPU-composited `transform` and `opacity` (or `clip-path` sparingly).
57. **CSS `transition: all`** — Unintended layout transitions & wasted style recalculation → Explicitly list `transition-property: transform, opacity`.
58. **Bouncy Underdamped Springs (`ζ < 0.85`) in Productivity UI** — Distracting wobble slows frequent actions → Use `ζ >= 0.85` (critically damped or crisp slight overshoot only in playful consumer moments).
59. **Sluggish Delay (`> 0 ms` entrance) on `Cmd+K`, Context Menus & Autocomplete** — Keyboard power users perceive lag immediately (`NN/G 100 ms` limit) → **`0 ms` instant appear** (or `<= 80ms` subtle opacity/scale from trigger origin).
60. **Linear Easing on UI Transitions** — Feels robotic and lifeless → Use natural deceleration (`cubic-bezier(0.22, 1, 0.36, 1)`) for entrances, spring physics for interactive controls.
61. **Non-Interruptible Animations (Pointer/State Locked Until End)** — UI feels frozen if user changes mind mid-flight → All transitions and springs MUST be interruptible mid-flight with velocity preservation.
62. **Laggy Drag/Swipe Gestures With Spring Delay During Touch** — Breaks physical connection to finger → Track pointer `1:1` during drag (`getCoalescedEvents` / direct transform), hand off velocity to spring only on release.
63. **Ignoring `prefers-reduced-motion: reduce`** — Triggers vestibular discomfort/nausea → Replace spatial translations/scales with instant state changes or subtle opacity fades (`<= 100ms`).
64. **Blanket `will-change: transform` on Hundreds of Elements** — Exhausts GPU VRAM & composite layers → Apply `will-change` dynamically only right before/during active heavy animation.
65. **Long Animation Frames (`LoAF > 50 ms`) From Unbatched DOM Reads/Writes** — Layout thrashing freezes main thread → Batch DOM reads before writes, virtualize large lists, debounce expensive work.
