# Apple’s New Liquid Glass Design: Practical Guidance for Designers

UXBrandDesign

22 Jul

#### From native mobile apps, hybrid REACT native apps and web apps, we have the experience to help you.

Book a free design consultation

---

The Liquid Glass language introduces a translucent, adaptive UI material across Apple’s 2025 OS releases and now ships in Figma’s latest effect update. When used thoughtfully, it can enrich hierarchy, but it carries real performance and accessibility costs if over-applied. The sections below summarise the design’s strengths and pitfalls, show how to recreate it in Figma, and outline best-practice patterns to keep products inclusive.

#### **1. What Liquid Glass is and isn’t**

- A dynamic “digital meta-material” that combines real-time blur, depth-based refraction and specular highlights to create floating panels and controls.1
- Adapts colour/contrast to underlying content and honours system settings for Reduced Transparency, Reduced Motion and High Contrast.1
- Requires higher-end Apple silicon to deliver 60 fps; older devices see a frosted fallback.[4]
- Apple’s accessibility guidance stresses content-first hierarchy and minimal glass above busy imagery.[1]

**Benefits:**

- Cohesive cross-platform look and feel.[2]
- Clear spatial grouping: floating glass layers naturally separate controls from content.1
- Subtle motion feedback (parallax/specular) improves perceived tactility for motor-impaired users.[6]

**Risks:**

- Legibility drops on complex wallpapers or where glass thickness is too light: contrast ratios can fall below WCAG 2.2 AA.7
- Overuse causes cognitive overload; too many translucent panes can feel “visual noise”.[9]
- GPU strain on low-power devices; fallback frost may diverge from the intended brand aesthetic.[4]

iOS 26 Control Centre using the Liquid Glass design.

####

#### 2. Re-creating Liquid Glass in Figma (latest update)

Figma 2025.07 introduces a built-in Glass effect, mirroring Apple's specifications.10 To convert any frame or component:

1. Select frame → Effects → Glass.
2. Adjust parameters:

   1. Lighting angle (simulates device tilt).
   2. Depth 0-30: Thicker glass increases refraction but harms readability. Keep ≤ 20 for UI controls.[11]
   3. Frost 10-25: For accessible translucency; > 30 looks “milky plastic”.[11]
3. Maintain text layers above the glass group; apply an inner shadow (white 30%, blur 6) for lift.[12]
4. Export motion prototypes with Smart Animate to show morphing tab bars and context menus.[11]

**Tip:** Build two variants—“Default” (full glass) and “Fallback” (20% opacity solid)—and link them to the user’s prefers-reduced-transparency token so devs can swap at runtime.

#### 3. Accessible usage guidelines

Apple’s HIG update and independent audits converge on four rules of thumb:

1. Minimum contrast: ensure 4.5:1 text/background ratio after blur. Use the new Xcode Accessibility Inspector or Figma Stark plugin.1
2. Layer economy: one primary glass sheet per view (toolbar, modal, or floating panel). Avoid stacking two translucent panes; nest buttons on solid fills inside the glass.[5]
3. Respect system toggles: Reduce Transparency must replace glass with solid colour; Reduce Motion disables parallax highlights.[8]
4. Motion limits: specular highlight amplitude ≤ 6 px; disable on battery-saver devices to prevent nausea for vestibular-sensitive users.7

#### Quick reference table

| Pattern | Do | Avoid | Notes |
| --- | --- | --- | --- |
| Navigation bars | Single 15 pt glass with adaptive tint | Glass over video backgrounds | Keeps 4.5 : 1 contrast |
| Cards/modals | Frost 20-25, depth ≤ 15 | Nesting glass inside glass | One translucent layer per Z-group |
| Buttons | Solid fill on glass; glass-on-glass only for featured CTAs at 18 pt+ | Thin outline-only buttons | Solid ensures touch target clarity |
| Icon theme | Default or Light/Dark icons | “All Clear” icons for general public homescreen | Transparent icons fail discoverability for many users |
| Lockscreen clock | Morph within bounding box; leave 8 pt safe area | Overlapping dog ears & time simultaneously | Illustration below |

#### 4. Maintaining the Designed for Humans tone

Designed for Humans advocates a warm, plain-English voice: inclusive, down-to-earth, jargon-free. Keep sentences short, favour active verbs, prioritise clarity over cleverness, and speak directly to people, not “users”.[16]

**When writing microcopy for glass components:**

- Lead with the verb (“Share file”) and drop helper verbs (“Please”) unless politeness adds value.
- Offer context hints only when required (“Swipe up to close”).
- Ensure tooltips remain visible on solid backgrounds when transparency is off.

#### 5. Updating existing designs

1. Audit each screen: tag layers as “content”, “chrome”, or “background”.
2. Replace chrome frames with Glass components; test contrast.
3. Provide fallback solid styles in the design token file.
4. Handoff performance budgets: max compositing layers per screen ≤ 4; blur radius ≤ 40 px on iPhone, 60 px on iPad/Mac.[1]
5. Run accessibility Verifications in TestFlight betas; recruit at least two low-vision testers to validate.3

#### Further reading

- Apple WWDC25 “Meet Liquid Glass” session video (free on developer.apple.com)
- Apple Human Interface Guidelines → Materials → Liquid Glass[1]
- Figma Community “Liquid Glass Effect” plugin for pre-set styles[17]
- Infinum: “Liquid Glass—Sleek, Shiny and Questionably Accessible” for critique[3]
- Geeky-Gadgets beta comparison for contrast tweaks[9]

By applying the material with restraint, testing rigorously, and offering solid fallbacks, designers can harness Liquid Glass’s elegance without leaving any audience behind.

---

#### Sources

[1] Liquid Glass - Wikipedia

[2] Liquid Glass - Figma

[3] Apple's “Liquid Glass” and What It Means for Accessibility - Reddit

[4] Meet Liquid Glass - WWDC25 - Videos - Apple Developer

[5] Liquid Glass - Figma

[6] Liquid Glass is beautiful, but is it practical, at least on flat screens?

[7] Apple introduces a delightful and elegant new software design

[8] Liquid Glass Effect - Figma

[9] Apple's 'Liquid Glass' won't make the sky fall - Curb Cuts

[10] Apple introduces a delightful and elegant new software design https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/

[11] How to create Liquid Glass in Figma: r/FigmaDesign - Reddit

[12] Apple's iOS 26 Liquid Glass: Sleek, Shiny, and Questionably ...

[13] Apple - Introducing Liquid Glass - YouTube

[14] Liquid Glass - Figma

[15] iOS 26 “Liquid Glass” Design Is A Low Vision Nightmare - Here's Why

[16] Liquid Glass Showdown: iOS 26 Beta 1 vs. Beta 3 – What Changed?

[17] New Glass Effects Feature in Figma | Figma Tutorials - YouTube

[18] Did Apple abandon its own design heuristics & accessibility ...

[19] All the Important New iOS 26 Features, From Liquid Glass to Photos App Fixes

[20] How to use the glass effect in Figma - YouTube

[21] designed for humans

[22] Is your brand's tone of voice music to your customers’ ears, or just ...

[23] Why are AI chatbots designed to sound like people? - Command AI

[24] Brand Voice: What It Is, Why It Matters + Examples | Sprout Social

[25] The Four Dimensions of Tone of Voice - NN/g

[26] How To Make AI-Generated Content Resonate With Humans - Acrolinx

[27] 4 recognisable brand voice examples

[28] Tone of Voice | Human Digital Insights

[29] Connecting Human-Centred Design to Innovation

[30] What is brand tone of voice, and why does it matter?

[31] Brand Tone of Voice: Guide with Real Examples - Lokalise Blog

[32] Digital humans: the future of human-like technology

[33] Microsoft's brand voice; above all, human and straightforward

[34] What is Brand Voice and Tone, and Why Does It Matter?

[35] Riding the wave: from human-centred design to human-centred AI

[36] You're not Duolingo: How to create your iconic brand voice

[37] The Role of Voice, Tone, and Microcopy in UX | Antoinette Houston

[38] AI and human-centred design: Why you need both

If you need a business case, accessibility audit, workshop or training, then Designed for Humans can help.

Let's make you compliant and accessible

## Curious about UX, accessibility and design?

Take a look at our other blogs

Blog

23 March 2026

When Art Walks Off the Wall and Onto Your Back: The Blake Mill x Lowry Evening

23 March 2026

There's something quietly radical about standing in a gallery full of Lowry originals whilst wearing a shirt covered in the very same matchstick figures staring back at you from the walls. Art, conversation, impeccable shirts, and a few things about Lowry himself that most people never know.

Read more →

23 March 2026

16 March 2026

What TEDx Manchester Taught Me About Listening, Living, and Letting Go of Your To-Do List

16 March 2026

TEDx Manchester 2026 at the Bridgewater Hall — seven hours, ten speakers, one very large stage. Here are the five talks that landed hardest, and what they mean for how we work, think, and pay attention.

Read more →

16 March 2026

2 March 2026

What Does the Future of Experience Actually Look Like? Here's What Four Experts Said at PwC

2 March 2026

We talked about big things. Some of us gestured a lot. And apparently I said something about glitter and turds that made it into the official Natter write-up, which feels like a personal milestone. Here's what actually came out of it.

Read more →

2 March 2026

19 December 2025

Merry Christmas, Happy Holidays and a bright 2026

19 December 2025

As the year wraps up, we wanted to say a big, genuine thank you for all your support. Whether you have worked with us, cheered us on, challenged our thinking or simply believed in what we are building, thank you for being part of our story so far.

Read more →

19 December 2025

14 December 2025

Can Gemini 3 speed up UI design without losing quality? (Yes it can)

14 December 2025

Gemini 3 can speed up UX and UI design without losing quality. This practical guide shows five ways to use it: wireframing, design system tokens and variables, UI to code, consistent visuals, and quick accessibility audits. Copy the prompts, ship useful artefacts, and stay inclusive.

Read more →

14 December 2025

14 November 2025

How do you ‘Make’ like a pro with Figma Make for smarter AI-powered prototyping?

14 November 2025

Power up Figma Make with prompts that read like a brief, frames that act like systems, and tight constraints. Use the 10 minute Make loop, Prompt DNA and a token bridge to keep prototypes fast, accessible and on brand. Less rework, sharper demos, more time for human craft.

Read more →

14 November 2025

13 November 2025

Intuitive interfaces: what actually makes them clear?

13 November 2025

Most “intuitive” interfaces are just clear. This article shows how to remove cognitive load with precise language, predictable structure, and visible feedback. Use the clarity trifecta and the 3–30 ladder, run the five-second test, and fix mobile-first friction that costs sign-ups and sales.

Read more →

13 November 2025

12 November 2025

Why should designers care about Tailwind and Shadcn in the AI era?

12 November 2025

Tailwind and Shadcn help designers and engineers move from ideas to accessible, consistent interfaces at speed, especially in an AI workflow.

Read more →

12 November 2025

UIUX

[
Paul Wilshaw](/blog?author=59f0f21a5ce350e29fe98700)

We craft innovative technology, inclusive products, accessible UX, communication solutions and delightful design experiences.

[Previous

## AI-powered card design: Speed, customisation and inclusion](/blog/transforming-card-design-with-ai-the-future-is-now)
[Next

## The European Accessibility Act: A Strategic Opportunity for UK Businesses](/blog/the-european-accessibility-act-a-strategic-opportunity-for-uk-businesses)
