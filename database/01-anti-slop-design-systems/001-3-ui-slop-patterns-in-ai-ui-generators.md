# 3 UI Slop Patterns in AI UI Generators: Purple Gradients, Inter Fonts, Uniform Cards - DEV Community

Ken Imoto

# 3 UI Slop Patterns in AI UI Generators: Purple Gradients, Inter Fonts, Uniform Cards

Open v0, Lovable, Bolt.new, or Claude Artifacts, and ask any of them for a modern SaaS landing page. They converge. Four independent tools produce pages that look like they came from one studio, and that studio really likes purple.

The convergence comes down to three patterns. Once you can name them, you can design around them. Until then, anyone who has seen ten AI-generated pages will spot yours in about two seconds.

## Why "modern" means the same thing to every generator

Before the three patterns, the mechanism.

These tools don't invent styles. They sample from a training corpus of what the open web calls "modern." The open web, between 2020 and 2024, decided "modern" meant three specific things, and now every generator reproduces them because the gradient-descent floor underneath every one of them points to the same local minimum.

v0 rebranded from `v0.dev` to `v0.app` in August 2025 and shipped full-stack. Lovable writes the backend too now. Bolt expanded its stack. Claude Artifacts generates React inside the chat window. The engines got smarter. The aesthetic did not move.

## Pattern 1: Purple Gradient Syndrome

Prompt any 2026 generator for a landing page hero and you get the same background. A diagonal gradient from purple to blue, sometimes with a floating geometric shape in the top right. Left-aligned heading, right-side mockup image. Sans-serif body text. A rounded white-text CTA that gradients again.

The lineage is traceable:

1. iOS/macOS popularized the aesthetic (Apple-style surface treatment).
2. Dribbble reinforced it (gradient-heavy posts upvote well).
3. CSS frameworks shipped it as a default (purple→blue linear-gradient works on every browser).
4. AI training data inhaled all three.

A gradient is fine on its own. The trouble is that this particular gradient has become the default placeholder for "we haven't decided what our brand is." Many generators, same prompt, same color. If your SaaS launch page gradient-matches your competitor's launch page, your positioning work has leaked into the stylesheet.

**Escape path:** Pick a background that is *not* a gradient and *not* pure white. Textured off-whites, warm earth tones, deep single-color navy. Anything that one generator cannot produce for free is worth more than one that twelve of them produce for free.

## Pattern 2: Inter Font Dependency Syndrome

Open the devtools on a v0-generated page. Open them on a Lovable-generated page. Open them on your competitor's new homepage. All three load Inter.

Inter is a well-made typeface. Rasmus Andersson released it in 2017 and has shepherded it since, Tailwind UI templates leaned on it heavily through 2020, Next.js tutorials settled on it around 2021, Figma switched its default UI font from Roboto to Inter in March 2022. By 2023 it was in nearly every piece of UI training data on the open web. By 2026 it had stopped registering as a choice at all.

That ubiquity has turned into a signal of its own. Shipping an Inter-only product in 2026 is a tell: "we did not spend one hour on type."

**Escape path:** Pair Inter with something that announces intent. Serif + mono for a developer tool. Display + grotesque for consumer. Even if you keep Inter as the body font, letting the headings carry a different voice turns a generated layout into a designed one.

## Pattern 3: Uniform Rounded Card Syndrome

Three columns. Four columns. All cards the same height. All cards `border-radius: 8px` or `rounded-lg`. All cards the same `box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12)`. All cards featuring icon + title + 2-line description.

The convergence has a provable origin:

```
<!-- The exact Tailwind pattern every generator reaches for -->
<div class="rounded-lg shadow-md p-6">
  <Icon class="h-10 w-10 text-indigo-500" />
  <h3 class="mt-4 font-semibold">...</h3>
  <p class="mt-2 text-sm text-gray-600">...</p>
</div>
```

Cards themselves are fine. A row of six identical ones, though, tells the reader that nothing on the page matters more than anything else. Real design communicates by making one card bigger, or weirder, or placed on its own. Generated design cannot. It has no model of which card the user is supposed to care about.

**Escape path:** Break the grid. One hero card at 2× size. One row of three, then one row of two, then one standalone. The visual hierarchy is what the generator doesn't know, which means it is what you still have to add.

## The Slop Score that catches all three

If you want a number, the source for this piece defines a weighted score across the five AI-UI tells:

```
Slop Score = (Gradient_penalty × 0.30)
           + (Inter_penalty × 0.25)
           + (Grid_uniformity × 0.20)
           + (Color_convergence × 0.15)
           + (Element_predictability × 0.10)
```

Score band interpretation:

| Range | Verdict |
| --- | --- |
| 0–30 | Distinctive. Escape successful |
| 31–60 | Mostly generic, some character |
| 61–80 | Typical AI slop |
| 81–100 | Pure template |

Run it against your current landing page before you run it against a competitor's. The number tends to be higher than most teams expect.

## What stays recognizable in 2026

Expect the three patterns to get more common over the next couple of years. Newer models are increasingly trained on pages that earlier generators produced, so the defaults feed back into themselves.

The practical implication for engineering teams: every AI-generated UI deserves a *second pass* that specifically removes the three signatures above. If you ship the first draft, you are shipping a photograph of the training corpus. If you spend fifteen minutes replacing the gradient, pairing the font, and breaking the card grid, you ship something that reads as yours.

---

The three patterns above are drawn from Chapter 7 of *AI Slop Escape Guide*. The full Zenn edition (Japanese) covers 17 chapters including before/after experiments, the full Slop Score definition, and other UI signatures beyond the three above. Canonical link to the source chapter is in the frontmatter.
