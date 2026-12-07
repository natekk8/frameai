# Medium

Oklch

Design Systems

# **OKLCH from a UI Designer’s Perspective: Moving Beyond Intuition in Color Design**

Wakana Asai

May 24, 2026

--

7

Listen

Until now, I’ve relied heavily on intuition when choosing colors.

In web design, even after settling on a brand color, you still need to define a wide range of colors — color scales for text and borders, and semantic colors for states like error, warning, success, and info.

In practice, even when trying to create lighter or darker variants of a brand color, it wasn’t obvious how to adjust the RGB values to get something that looked natural — so I ended up tweaking by eye, little by little.

My husband, who is an engineer, proudly showed me his portfolio built with OKLCH, saying “These days, there’s a great way to specify colors called OKLCH.”

At first, I assumed it was just a frontend thing, but once I looked into OKLCH, I realized it was also relevant to the kind of color adjustments UI designers make every day — and to designing color palettes for design systems.

So in this post, I’d like to share what I learned about OKLCH and what I actually tried — from a UI designer’s perspective.

## 1. What is OKLCH?

To give a bit of background, OKLCH is a representation of the Oklab color space in LCH format.

Oklab was created in 2020 by Björn Ottosson, a software engineer and game developer from Sweden.

It was designed as a simple color space for image processing that could accurately predict how humans perceive lightness, chroma, and hue.

OKLCH represents colors using three components: lightness, chroma, and hue.

That’s why I felt OKLCH is a good fit for UI designers — it lets you work intuitively, whether you’re adjusting lightness, tweaking chroma, or creating variations while keeping the same hue.

## 2. How OKLCH Differs from RGB, HSL, and LCH

What stood out to me most about OKLCH is that it feels closer to how we actually perceive color, which makes adjustments easier to predict.

To understand what makes it different, let me compare it with RGB, HSL, and LCH — three formats commonly used in digital design.

### RGB

RGB represents color by defining how much red, green, and blue light are mixed, with each value on a scale of 0 to 255. RGB is a fundamental and convenient format for displaying colors on screen, but from a color-adjustment standpoint, it’s hard to call it intuitive.

Press enter or click to view image in full size

For example, the rightmost color is the brand color I use in my portfolio. Even when I want to create a slightly darker version for a hovered button state — while keeping the overall feel of the brand color — it’s not intuitive to figure out how to do that just by looking at the RGB values.

### HSL

HSL represents color using three components: hue, saturation, and lightness. One key characteristic of HSL is that even if two colors share the same lightness value, they can look very different in terms of perceived brightness.

Press enter or click to view image in full size

As shown in the chart above, when all colors share the same saturation of 100% and lightness of 50% with only the hue changed, yellow still looks brighter and blue looks darker. Stripping out the color information and comparing in grayscale makes this difference even more apparent. In other words, even if you set the same lightness value across colors, their visual weight and prominence can vary significantly depending on the color — and that shows up clearly in a UI.

OKLCH, on the other hand, is designed with lightness that more closely reflects human perception — which means perceived brightness tends to appear more consistent across colors, compared to HSL.

### LCH

LCH represents color using lightness, chroma, and hue. While LCH may look similar to OKLCH at first glance, it has a known weakness where hue can shift unexpectedly in certain color ranges — particularly in the blues with high lightness and low chroma.

Press enter or click to view image in full size

As shown in the chart above, even when H is fixed at 300° and only lightness and chroma are adjusted, clearly purplish tones start to appear in areas with high lightness and low chroma.

Compared to LCH, OKLCH tends to keep the hue more stable even when lightness and chroma are adjusted, making color changes easier to predict.

## 3. Why OKLCH Works Well for Design Systems

One area where I find OKLCH particularly useful is when systematically building out and managing color — and that’s exactly where it aligns so well with design systems.

## Get Wakana Asai’s stories in your inbox

Join Medium for free to get updates from this writer.

Remember me for faster sign in

To put it into practice, I tried this out using my brand color `#056CE1` from my portfolio.

### Color Scale

Converting `#056CE1` to OKLCH gives oklch(55.13% 0.196 257.39). I placed this color at Brand 500 and built out the color scale based on the following guidelines.

- Keep hue as consistent as possible
- Gradually change lightness
- Keep chroma higher in the middle, and pull it back toward the lighter and darker ends.

```
Brand 50  / oklch(97% 0.014 257.39) / #EFF6FF
Brand 100 / oklch(93% 0.033 257.39) / #DAE9FF
Brand 200 / oklch(86% 0.068 257.39) / #B5D3FE
Brand 300 / oklch(77% 0.110 257.39) / #87B6FA
Brand 400 / oklch(66% 0.150 257.39) / #5392EC
Brand 500 / oklch(55.13% 0.196 257.39) / #056CE1
Brand 600 / oklch(48% 0.170 257.39) / #0559BA
Brand 700 / oklch(40% 0.141 257.39) / #034492
Brand 800 / oklch(32% 0.110 257.39) / #043069
Brand 900 / oklch(24% 0.075 257.39) / #041E42
```

Press enter or click to view image in full size

In this way, by keeping the hue fixed and adjusting lightness and chroma, I was able to build out a full color scale — from light background colors all the way to deep UI colors — while preserving the overall feel of the brand color.

### Semantic colors

For semantic colors, I followed the same lightness and chroma pattern from the brand color scale, changing only the hue to suit each use case. The hue values for each 500-level color are as follows:

- Error … H: 25
- Warning … H: 85
- Success … H: 145
- Info … H: 210

Press enter or click to view image in full size

This makes it easier to maintain a consistent sense of lightness and visual weight across the UI, even when the hues differ.

### Dark mode

For the dark mode color scale, I designed a new lightness and chroma pattern, different from the one used in light mode.

- Unlike in light mode, higher numbers get darker. The upper limit on the light side is also kept lower, narrowing the overall lightness range.
- Keep chroma lower overall compared to light mode.
- Keep the same hue values as light mode.

Press enter or click to view image in full size

On dark backgrounds, extreme contrast in lightness can feel harsh or overwhelming. Colors also tend to appear more saturated than they do in light mode, even at the same chroma value.

For these reasons, rather than simply inverting the light mode values, I narrowed the lightness range slightly and kept chroma lower overall.

### Accessibility

OKLCH can also be helpful when thinking about accessibility.

Press enter or click to view image in full size

Of course, using OKLCH doesn’t automatically make your color palette accessible — you still need to verify the contrast ratio between text and background colors.

Still, being able to view colors through the lens of lightness makes it easier to stay mindful of the brightness difference between background and text while adjusting.

In this way, OKLCH makes it easier to think about color in terms of lightness, chroma, and hue — rather than relying on intuition alone. When it comes to systematically building out and managing color, I felt OKLCH is an incredibly valuable tool for design system work.

## 4. Looking Ahead

Figma, which many designers use daily, currently doesn’t support OKLCH through its native color picker — meaning you need to rely on external tools or plugins if you want to work with OKLCH.

On the other hand, OKLCH is gradually being adopted on the developer side. For example, Tailwind CSS v4, officially released in January 2025, changed its default color palette from RGB to OKLCH. With adoption moving faster on the development side than the design side, gaps in how colors are managed between design and implementation are becoming harder to avoid.

For now, tools like OKLCH Color Picker & Converter let you convert between HEX, RGB, HSL, and OKLCH values. However, not all OKLCH colors can be represented in sRGB — in those cases, the color will be converted to the nearest equivalent within the displayable range, so it’s worth keeping that in mind.

Of course, you’ll still need to verify how the colors actually look in your UI — checking for brand consistency and accessibility.

That said, I find OKLCH genuinely exciting because it gives designers a way to move beyond intuition and approach color with more intention.
