# The Hidden Math Behind Perfectly Nested Border Radius

## How Limits Reveal a UI Design Secret

Sheida Shakeri

Mar 9, 2025

--

Listen

Press enter or click to view image in full size

Ever tried to stack rounded containers inside each other and felt like something was just… *off*?

You’re not alone. Many designers follow this simple rule when nesting elements:

> ***Outer Radius = Inner Radius + Gap***

It makes sense — if the inner element has a 16px radius and sits inside a container with 8px padding, the outer radius should be **24px (16px + 8px)** to maintain smooth corners.

But here’s the twist: **What happens when the gap disappears?**

## A Thought Experiment: What If the Gap Is Zero?

Let’s imagine two squares:

- The **outer square** has a **1px outline stroke** (border).
- The **inner square** is nested *perfectly* inside it.

At this point, the only thing separating them is that **1px outline**.

Now, let’s push this idea further. What if we **gradually shrink** the gap between the two elements? As the distance **approaches zero**, something interesting happens:

Press enter or click to view image in full size

In simple terms: **As the gap shrinks toward zero, the inner radius must shrink too — just enough to keep everything perfectly aligned.**

Press enter or click to view image in full size

This isn’t just a *design trick* — it’s a **mathematical truth** that naturally emerges when working with border radius in UI design.

## Why Does This Matter in UI Design?

Most designers don’t explicitly think in terms of mathematical limits, but they **feel** when something is off. The human eye is incrediblygood at spotting inconsistencies, even subconsciously.

By using this approach, you can ensure that nested elements alwayslookcohesive, without awkwardly clipped or misaligned corners.

This is especially useful in:

● **Card Components** (where content layers should flow smoothly)
● **Modals & Pop-ups** (where multiple layers need to feel natural)
● **Buttons & Inputs** (where UI elements shouldn’t feel disjointed)

## Wrapping It Up

Border radius isn’t just a random design choice — it follows a **logical pattern** that you can fine-tune using **mathematical intuition**.

Next time you’re working with nested containers, remember this: **If the gap is shrinking, the inner radius should shrink too.** The smoother your transitions, the more polished and professional your UI will look.

What do you think? Have you ever struggled with nested border radius before? Let me know in the comments!
