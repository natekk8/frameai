# Fluid type and zoom: passing WCAG 1.4.4 with clamp()

1. Home
2. Learn
3. Fluid type and zoom

# Fluid type and zoom

How a fluid heading can get smaller when you zoom in, the maths that predicts it, and the one-change fix.

By **Mark McNeece**, Founder, 365i. Published 1 December 2026. Last reviewed 1 December 2026.

Editorially reviewed by Mark McNeece on 1 December 2026. Read our editorial standards.

This guide's failing example: 16 to 64px

`clamp(1rem, -0.1739rem + 5.2174vw, 4rem)`
Open in the generator

On this page

1. WCAG 1.4.4 and fluid type: the rule
2. Why a clamp() font size can fail zoom
3. The 2.5 times rule for clamp() accessibility
4. Fixing a fluid font size that fails zoom
5. Failure F94: a clamp() with no rem part
6. Strict mode: fluid type at 300% zoom
7. How to test fluid typography with zoom
8. What a zoom check does not cover

## WCAG 1.4.4 and fluid type: the rule

Fluid typography accessibility comes down to one success criterion. WCAG 2.2 Success Criterion 1.4.4, Resize Text, at level AA, asks that

> "text can be resized without assistive technology up to 200 percent"
> W3C, WCAG 2.2, Understanding Success Criterion 1.4.4

For fixed sizes that's automatic: zoom to 200% and a 16px paragraph becomes 32 device pixels. For a clamp() it isn't, and that surprises people, because clamp() looks like a responsive, accessible technique. It is one, as long as the numbers inside it are right. This guide explains which numbers, and how the clamp generator checks them on every value it makes.

## Why a clamp() font size can fail zoom

The whole of clamp() accessibility turns on one detail of how zoom works. Zooming a page does two things at once. It makes every CSS pixel bigger, so rem and px sizes grow. And it makes the viewport narrower in CSS pixels: a 1280px window at 200% zoom is a 640px layout. The vw part of a clamp() follows that narrower viewport, so it *shrinks* as you zoom, while the rest grows. A clamp() with a steep vw part can lose more to the first effect than it gains from the second.

Here is a real failing value, a heading from 16px to 64px between 360px and 1280px screens:

font-size, 16 to 64pxCopy

```
clamp(1rem, -0.1739rem + 5.2174vw, 4rem)
```

Fails the zoom check on screens from 824px to 2712px. 16px on screens up to 360px wide, grows smoothly, and stops at 64px from 1280px.Open in the generator

On a 1280px screen it renders at 64px. Zoom to 200% and the engine's model gives **61.22 device pixels, 0.957 times the original**. The reader asked for bigger text and got slightly smaller text. Media queries aren't immune to this either: the clamp() vs media queries guide measured a three-step stack growing only 1.17 times at the same zoom.

## The 2.5 times rule for clamp() accessibility

Maxwell Barvian worked out exactly when a fluid size passes, in a 2023 Smashing Magazine article that the generator's zoom check is built on. He modelled the size at every zoom level and screen width, and found that browsers' maximum zoom of 500% leaves room for a simple test: the largest size must be

> "less than or equal to 2.5 times the minimum value"
> Maxwell Barvian, Addressing Accessibility Concerns With Using Fluid Type

That's the shortcut: keep the ratio at 2.5 or below and the text always reaches double size somewhere up to 500% zoom, which is what WCAG 1.4.4 asks for. Our failing example has a ratio of 4, which is why it fails. When the ratio is above 2.5 a value can still pass, depending on its screen widths, so the generator doesn't stop at the shortcut. It runs the full model, checking every screen width from 320px to 3840px in 8px steps, and reports the exact range where a value fails.

The rule caught a mistake in our own tool. On 1 December 2026, while choosing values for the fluid hero heading recipe, we found the generator's own hero preset ran from 40px to 120px, a ratio of 3, and failed its own zoom check on screens from 1056px to 2256px. We changed it to 40px to 100px, exactly 2.5, and added a test that every preset passes.

## Fixing a fluid font size that fails zoom

There are two ways back inside the rule: raise the smallest size or lower the largest. The generator works out the smallest single change that passes and offers it as one click. For the failing example, it raises the smallest size from 16px to 26px:

font-size, 26 to 64pxCopy

```
clamp(1.625rem, 0.6957rem + 4.1304vw, 4rem)
```

Passes the zoom check. 26px on screens up to 360px wide, grows smoothly, and stops at 64px from 1280px.Open in the generator

That's a ratio of about 2.46, inside the rule, and it's the usual shape of a clamp() accessibility fix: the range gets narrower, not the idea. Raising the floor is usually the better fix for headings, because it also makes them read better on phones; lowering the ceiling suits display type that was only ever decoration at its largest size. The font-size: clamp() guide has a starter set of heading sizes that all pass.

## Failure F94: a clamp() with no rem part

W3C documents one failure specifically for this area, Failure F94:

> "incorrect use of viewport units to resize text"
> W3C, Failure F94

It covers text sized with viewport units alone. A clamp() can slip into it when its middle value has no rem part, such as `clamp(1rem, 4vw, 2rem)`, which the formula produces whenever the line between your two points passes through zero. Page zoom may still pass with it, but browsers' text-only zoom, which scales text without scaling the layout, can't enlarge the fluid part at all. The generator flags it with a warning and suggests nudging a size or a screen width so a rem part comes back. The clamp() formula guide explains when the rem part disappears.

## Strict mode: fluid type at 300% zoom

Barvian's model assumes 500% zoom, which he notes all modern browsers allow. That hasn't always been so. When Adrian Roselli tested responsive type in 2019, Firefox's zoom stopped at 300%, and he wrote that at that point

> "Firefox users cannot zoom any more"
> Adrian Roselli, Responsive Type and Zoom

A browser that stops early leaves a fluid size less room to reach double. So the generator keeps that older, stricter target as an option: strict mode requires text to reach double size by 300% zoom. It's a demanding target. In the engine, the h1 value from the formula guide, 32px to 64px, passes the default check but fails strict mode on screens from 824px to 1992px, and the strict fix raises its smallest size to 41px. Use strict mode when your audience may include older browsers, or when you simply want the widest margin.

## How to test fluid typography with zoom

Mark McNeece, who built the original generator, learned this one on real pages: "I've been caught out by text that looked fine at my usual zoom and ran off the screen when someone enlarged the page. For someone who reads at 200% zoom, that's how they see the site every day, so the real test is whether they can enlarge the heading and still read every word."

That last sentence is two checks in one. The heading has to grow, which is WCAG 1.4.4 and what the generator's verdict covers. And it has to still fit, which is WCAG 1.4.10, Reflow, and depends on the real page, its layout and its longest words. So the steps below end in the browser, not in the generator.

1. **Check the value before you use it.** Every value the generator makes carries a pass or fail verdict, with the failing screen widths if any.
2. **Zoom the real page.** At a desktop width, press Ctrl and plus (Cmd and plus on a Mac) up to 200%, and check the text has roughly doubled, as WCAG 1.4.4 requires.
3. **Repeat at a wide width.** Failures usually sit on large screens, where the vw part is biggest.
4. **Try text-only zoom.** Firefox can zoom text without the layout (its Zoom Text Only setting); a value without a rem part won't grow there.

## What a zoom check does not cover

- **One criterion, one value.** The check covers 1.4.4 for a single font size. Reflow (1.4.10), contrast, text spacing, focus and the rest of WCAG are separate.
- **A model, not a browser.** The check follows Barvian's model of how browsers zoom, which matches modern Chrome, Safari and Firefox. Test real pages too.
- **Not a compliance sign-off.** A passing value removes one common failure. Accessibility is confirmed by testing with assistive technology and the people who use it.

## Frequently asked questions

Is clamp() accessible?

It can be. A clamp() font size passes WCAG 1.4.4 when zooming can still make the text twice its normal size. Keeping a rem part in the middle value and the largest size within 2.5 times the smallest is enough for that at the zoom levels browsers allow.

Why does fluid type fail WCAG 1.4.4?

Browser zoom makes the viewport narrower in CSS pixels and scales rem and px, but not the vw part of a size. A steep vw part can therefore cancel out the zoom, so the text grows too little, or even shrinks.

What is the 2.5 times rule for fluid type?

Maxwell Barvian showed that if the largest font size is no more than 2.5 times the smallest, the text always reaches double size by 500% zoom, so it passes 1.4.4 in modern browsers without any further maths.

What is WCAG failure F94?

It is W3C's documented failure for text sized with viewport units alone. A clamp() whose middle value has no rem part falls into it, because text-only zoom cannot enlarge it.

How do I fix a clamp() that fails the zoom check?

Raise the smallest size or lower the largest until the ratio comes back within range. The generator offers the smallest single change that passes; for 16px to 64px it raises the smallest size to 26px.

What does strict zoom mode check?

Whether the text reaches double size by 300% zoom rather than 500%. Modern browsers zoom to 500%, but some older ones stopped at 300%, so strict mode leaves the widest margin. Many common heading values fail it.

Does a passing zoom check make my site accessible?

No. It covers one success criterion for one value. Reflow, contrast, focus, text spacing and much more are separate, and nothing replaces testing with real assistive technology and real users.

## Try it in the tools

- **Clamp generator**One fluid value, checked for zoom, copied for any builder.
- **Type scale**Every heading size as a clamp(), from one base and two ratios.

## Keep reading

- **font-size: clamp() in practice**A starter set of sizes that all pass.
- **The clamp() formula**Where the rem and vw parts come from.
- **clamp() vs media queries**Media queries have a zoom problem too.
- **Fluid hero heading**The biggest value that still passes.

## Sources

1. W3C: Understanding Success Criterion 1.4.4 Resize Text
2. W3C: Failure F94, incorrect use of viewport units to resize text
3. W3C: Understanding Success Criterion 1.4.10 Reflow
4. Maxwell Barvian, Smashing Magazine: Addressing Accessibility Concerns With Using Fluid Type
5. Adrian Roselli: Responsive Type and Zoom
