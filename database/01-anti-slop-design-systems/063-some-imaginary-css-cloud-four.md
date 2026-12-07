# Some Imaginary CSS

By
Tyler Sticka

January 22nd, 2020

Topics

- CSS
- Standards

The other day I was using CSS grid and custom properties to solve some problems that would have seemed almost impossible only a year or two ago. This made me wonder: What CSS could I be writing in a few years that might seem far-fetched today?

Just for fun, I went through some of my recent CSS files and re-wrote portions using fictional CSS features I *wish* existed. Then I asked a few of my capable Cloud Four crew to help me illustrate some of those ideas.

As far as I know, **none of these examples are real as of this writing**… they are purely flights of fancy!

Permalink to Container Queries

## Container Queries

This is the most requested missing CSS feature, and I continue to find use cases with each and every project. Here’s a simple one: Only round an element’s corners when it’s narrower than the full viewport width.

```
.card:media(width < 100vw) {
  border-radius: 0.5em;
}Code language: CSS (css)
```

Illustration by Paul Hebert

Permalink to Content-Aware SVG

## Content-Aware SVG

Plugins like PostCSS Inline SVG have made me pine for a future where SVG is as much a first-class citizen of our presentation as it is our content.

```
@svg icon-star {
  content: url("/icons/star.svg");
  stroke: currentColor;
  stroke-width: 0.125em;
}

.icon-star {
  background-image: icon-star;
}Code language: CSS (css)
```

Permalink to Align to Typeface Median

## Align to Typeface Median

`vertical-align: middle` aligns an element with the baseline of text minus half its x-height. This makes it a poor fit for glyph-sized elements like icons, which will always look a *tad* too low. Ideally we’d have a property that would align with the middle of the typeface’s cap height instead.

```
.icon {
  vertical-align: text-middle;
}Code language: CSS (css)
```

Permalink to Borrow Scroll Behavior from Document

## Borrow Scroll Behavior from Document

It’s easy to make child elements scroll independently of the document. But it would be nice to easily allow “fullscreen” elements like modals and menus to take over as the document’s primary scrolling element.

```
.menu.is-open {
  overflow: document;
}Code language: CSS (css)
```

Permalink to Click/Touch Target Sizing

## Click/Touch Target Sizing

Making elements large enough for our fingers can be more challenging than it seems. It’d be swell if we could manipulate the interactive area via CSS!

```
.button {
  pointer-box-offset: 0.5rem;
}Code language: CSS (css)
```

Illustration by Danielle Romo

Permalink to Pseudo Elements Between Siblings

## Pseudo Elements Between Siblings

Horizontal navigation patterns like breadcrumbs often include visual separators between each segment. While there are several ways to style these separators via CSS (using pseudo elements and adjacent sibling selectors, for example), a surprising number of websites still hard-code vertical bars or other text characters right in their HTML.

Maybe what we need is a simpler way to inject content *between* adjacent elements instead of just before or after?

```
.breadcrumbs > *::between {
  content: "▸";
  margin: 0 2ch;
}Code language: CSS (css)
```

Illustration by Danielle Romo

Permalink to Easily Style Form Affordances

## Easily Style Form Affordances

It feels a little silly that we can’t just override `<select>` arrows and similar details without obliterating them entirely.

```
select::expand {
  content: url("icons/arrow-down.svg");
}Code language: CSS (css)
```

Illustration by Paul Hebert

Permalink to Optical Margin Alignment

## Optical Margin Alignment

Something I always miss from my graphic design days is the ability to automatically align quotation marks, uppercase “T” characters, etc. slightly *past* the box margin so they appear more visually balanced.

```
body {
  text-align: optical left;
}Code language: CSS (css)
```

**Update:** Amelia Bellamy-Royds helpfully pointed out that this may be partially addressed by the `hanging-punctuation` property. It’s only supported in Safari as of this writing, but it looks like a promising step!

Permalink to Eased Gradients

## Eased Gradients

Gradients can look pretty gnarly in browsers without some easing applied! Crossing my fingers that this eventually makes it into the CSS spec.

```
.example {
  background-image: linear-gradient(to bottom, cubic-bezier(0.455, 0.03, 0.515, 0.955), #456BD9, #F14CA3);
}Code language: CSS (css)
```

Illustration by Arianna Chau

Tyler Sticka
has over 20 years of experience designing interfaces for the web and beyond. He co-owns Cloud Four, where he provides multidisciplinary creative direction for a variety of organizations. He’s also an artist, writer, speaker and developer. You can follow Tyler on his personal site, Mastodon or Bluesky.
