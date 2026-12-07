# What are OKLCH colors?

`oklch` is a newer color model that is designed to be perceptually uniform. This means colors match how humans perceive them, which makes them much easier to work with.

## Color models

Before being able to understand how `oklch` differs from the other color models, it’s important to understand some of the basic color concepts.

Color models are systems to describe colors. These include `rgb`, `hsl`, `lch`, `oklch` and more. The model determines how easy it is to manipulate or think about a color.

oklch(0.55 0.18 260)

hsl(220 100% 50%)

rgb(0, 128, 255)

lch(60% 60 260)

lab(50 -10 -50)

color(xyz 0.18 0.19 0.6)

## Gamut

Gamut is the set of colors a model can express. It defines the playing field the model lives in. Common gamuts include sRGB (the web default) and Display-P3, which is used on modern devices.

Display-P3

sRGB

CIE 1931 xy chromaticity diagram (opens in a new tab)

There is a lot more nuance when you get into color spaces. They don’t just define a gamut, but also things like the white point and transfer function. I left those out to keep the article simple.

## Structure

`oklch`, same as `lch`, consists of three values: Lightness, Chroma and Hue. The difference between the two is the underlying color space that the color model uses, which, in the case of OKLCH, is OKLab (opens in a new tab).

**Lightness** - Controls color brightness.
Measured in values between 0 and 1 or a percentage ranging from 0% to 100%.

**Chroma** - Controls the intensity of the color,
similar to saturation.

**Hue** - Controls the hue, measured in degrees
ranging from 0 to 360.

oklch(

0.5

Lightness

0.2

Chroma

40

Hue

)

## Consistent brightness

Let’s say you want to create a couple of buttons and you want each one to have a different color. The usual workflow with other color models would be defining the first color and then handpicking others to match it.

With `oklch`, you can use the same value for all of them and only change hue. That way you create colors that look and feel the same.

oklch

oklch

oklch

oklch

hsl

hsl

hsl

hsl

oklch(0.50 0.16 30)oklch(0.50 0.16 150)oklch(0.50 0.16 250)oklch(0.50 0.16 320)

hsl(30 100% 50%)hsl(150 100% 50%)hsl(250 100% 50%)hsl(320 100% 50%)

Lightness50%

You can do the same thing with color models like `hsl`, but as you can see above, the colors don’t look uniform. Some are lighter, some darker, some pop more and some less.

This is one of the major advantages of `oklch` over other color models. Creating perceptually uniform color palettes and working with them is very easy.

## Predictable shades

It also works the other way around. You can change the lightness value to create shades without the hue or saturation drifting, unlike in other color models.

OKLCH

OKLCH

HSL

HSL

In the example above, you can see that the `oklch` colors maintain consistent blueness across all of the shades, while in the `hsl` example, the lighter shades drift to purple and the darker ones muddy out toward gray.

## Gradients

Gradients work differently in `oklch` too. By default, gradients using hex or `rgb` colors are calculated in red, green and blue values, which often leads to muddy midpoints and uneven brightness.

sRGB

OKLAB

OKLCH

When you tell a gradient to use `oklch`, it follows lightness, chroma and hue. In the example above you can see that the starting and ending points are the same but the colors the gradient passes through are quite different.

Yellow

Blue

Green

Red

OKLCH

OKLAB & SRGB

This can be a double-edged sword. While some gradients might look smoother, you might also see colors that you’ve never defined. This is because hue in `oklch` is circular and gradients can take unexpected detours.

To avoid this, many tools use `oklab` for gradients instead, because it interpolates in a straight line and gives more consistent results. It’s also what browsers use by default when a gradient contains `oklch` colors.

## Color space support

The sRGB gamut can’t reach a lot of colors that modern screens can show. In `oklch`, you can write colors that are only possible to render on a screen that supports Display-P3 colors.

sRGB

Display-P3

If your display supports Display-P3, the right colors will appear more vivid than the left ones.

If your display only supports sRGB, the colors should look nearly identical, as the browser maps the out-of-gamut color back inside the sRGB gamut.

Keep in mind that grays are identical in sRGB and Display-P3, so there would be no difference there.

## Maximum chroma

`oklch` can also define more colors than any real screen can show. It can specify values that don’t fit inside any actual gamut like sRGB or Display-P3.

Let’s take this color as an example: `color: oklch(0.7 0.4 40)`. It has a very high chroma value and it could mathematically exist, but in practice it lies outside of any real display’s gamut.

When this color is used, it will get clipped or mapped to the nearest representable color inside the gamut.

globals.css

```
@layer base {
  :root {
    color: oklch(0.7 0.4 40);
  }
}
```

Generally you don’t want this to happen, as the clipped color can often look very different from the defined one.

That’s why there’s a maximum chroma value. It’s the highest chroma a display can show for a given lightness, hue and gamut.

## Browser support & fallbacks

`oklch` colors were introduced in CSS Color Module Level 4 (opens in a new tab) and they are well supported across all modern browsers.

They aren’t supported in older browsers though. If that worries you, you can add fallbacks with the `@supports` directive in CSS.

globals.css

```
@layer base {
  :root {
    /* sRGB hex */
    --color-gray-100: #fcfcfc;
    --color-gray-200: #fafafa;
    --color-gray-300: #f4f4f4;

    @supports (color: oklch(0 0 0)) {
      /* OKLCH */
      --color-gray-100: oklch(0.991 0 0);
      --color-gray-200: oklch(0.982 0 0);
      --color-gray-300: oklch(0.955 0 0);
    }
  }
}
```

This way the browser uses `oklch` if it’s supported and falls back to sRGB if it isn’t. Keep in mind this doesn’t magically change the colors. If an `oklch` color fits in the sRGB gamut, it looks the same as the equivalent hex color.

## oklch.fyi

I built a tool dedicated to `oklch` colors called oklch.fyi (opens in a new tab). It generates color palettes, it can take your existing CSS variables and convert them to `oklch` and more.

Try it out (opens in a new tab)

## Hacker News

Thank you to whoever posted this article on Hacker News (opens in a new tab). I’m glad that people enjoyed it and that it sparked a discussion.

It’s still crazy to me that it reached the number one spot on the front page. The feedback in the thread was great and I’ve tweaked this article a lot based on it.

## More

If you enjoy articles like this and want to learn more, take a look at Interfaces, my design engineering magazine.

It’s where I share everything I know about building *great* interfaces. From animation and typography to performance and accessibility.

Interfacesx-heightoklch(0.991 0 0)oklch(0.173 0 0)The Design Engineering *Magazine*font-libre-baskerville

Try Interfaces (opens in a new tab)

PreviousUnderstanding gradientsNextNotes
