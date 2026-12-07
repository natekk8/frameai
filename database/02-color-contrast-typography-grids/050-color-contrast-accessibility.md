# Color Contrast Accessibility - What Is It & How to Check

Home / Blog / Color Contrast Accessibility – What Is It & How to Check

# Color Contrast Accessibility – What Is It & How to Check

Understand color contrast, check your WCAG compliance, and make your content easier for everyone to read.

Melwyn Joseph
Author

Updated November 25, 2026

About 12 min read

## What's Included

Color contrast is a key part of accessible design. It determines how easily people can see, read, and interact with content on websites, apps, and social media. Yet, despite its importance, it remains one of the most common accessibility issues.

The WebAIM Million 2026 report found that low contrast text was the most common WCAG failure, affecting 83.9% of home pages. We found the same trend in our own retest of websites covered by the European Accessibility Act (EAA), conducted one year after the law took effect.

In this guide, you’ll learn what color contrast is, why it matters, how to measure it, and how to apply it effectively across your website, app, and other digital content.

## What is color contrast?

Color contrast is a measure of the difference in **luminance** or **perceived** **brightness** between two colors. It describes how much a **foreground element** (like text, icons, or buttons) stands out from its **background**, affecting how easily people can see, read, and interact with the content.

Color contrast applies everywhere color is used. It’s key in digital spaces like websites, apps, graphics, and videos, and it also matters in the physical world, from packaging to signboards. Good contrast makes content visible and understandable in every context.

In digital interfaces, this concept becomes even more critical.

A page has many elements that must stay clear and usable. For example, a button needs enough contrast in two ways: the text should stand out against the button color, and the button itself should be distinct from the background so users can easily interact with it.

Color contrast sits under WCAG’s Perceivable principle, one of the four WCAG POUR principles that shape every accessibility requirement. If you want the wider framework contrast fits into, that’s a good next read.

## Why color contrast matters

Not everyone sees colors the same way.

People with low vision, color blindness, or ageing eyes often struggle when text and background colors lack sufficient contrast. For these users, low contrast between text and background can make content difficult or even impossible to read.

But it’s not just about disability. Everyday conditions can make reading hard for anyone.

Think about reading your phone outside on a sunny day. Low-contrast text can be hard to see in the bright light. Or at night, when your screen is dim, and your eyes are tired after a long day, pale text on a dark background can almost disappear.

Good color contrast helps in all these situations. It improves readability, usability, and overall comfort for everyone, not just for people with vision impairments. Contrast failures are also one of the easiest issues for a plaintiff’s expert to spot in an audit, which makes them a recurring detail in accessibility lawsuits.

Contrast is one piece of a wider picture, which we cover in our guide to accessibility for visually impaired users.

### Catch every colour contrast issue across your whole site in one go.

WebYes Accessibility scans your entire site for colour contrast failures and other WCAG issues, then suggests AI-powered fixes you can apply fast.

Scan your site for contrast issues

## Methods for measuring color contrast

There are two main ways to measure color contrast.

The first is the **WCAG contrast ratio**, which relies on a mathematical formula to compare the brightness of two colors. The second is the **APCA method**, which focuses on how people actually perceive contrast rather than just calculating it.

Let’s look at both.

### 1. WCAG contrast ratio

The WCAG contrast ratio method measures the **relative luminance difference** between the **foreground** (such as text or icons) and the **background** behind them. This helps determine how much the two colors stand out from each other.

The contrast ratio is calculated using the following formula:

**Contrast ratio = (L1 + 0.05) / (L2 + 0.05)**

Here,

- **L1** is the relative luminance of the lighter of the colors, and
- **L2** is the relative luminance of the darker of the colors.

The resulting value ranges from **1 to 21**, commonly written as **1:1 to 21:1**. A ratio of **1:1** means there is no contrast at all, such as white text on a white background. A ratio of **21:1** represents the highest possible contrast, like black text on a white background.

According to WCAG 2.1, here are the minimum recommended contrast ratios:

| **Type of Text or Element** | **Minimum Contrast Ratio (WCAG 2.1 Level AA)** |
| --- | --- |
| Normal text | 4.5:1 |
| Large text (18pt or 14pt bold) | 3:1 |
| User interface components and graphical objects | 3:1 |

These are the Level AA figures, which is the level most legal and regulatory frameworks reference. WCAG 2.2 also defines a stricter Level AAA: 7:1 for normal text and 4.5:1 for large text. AAA is optional for most websites, but worth aiming for if your content serves a lot of low-vision readers.

### 2. APCA (Advanced Perceptual Contrast Algorithm)

The Accessible Perceptual Contrast Algorithm (APCA) is a modern way to measure color contrast. Unlike the WCAG contrast ratio, which is purely mathematical, **APCA is perceptual**. It focuses on how people actually *see* contrast in real viewing conditions.

The APCA calculates a **Lightness Contrast (Lc)** value that reflects how readable text appears on its background. It considers the **brightness of the colors**, the **font size**, the **font weight**, and whether the text is on a **light or dark background**.

The Lc(Lightness Contrast) value typically ranges from **-105 to +105**.

- **Positive values** represent **dark text on light backgrounds**.
- **Negative values** represent **light text on dark backgrounds**.
- A higher absolute Lc value means stronger contrast and better readability.

For example, **+105** and **-105** both indicate excellent contrast, making the text highly readable and easy to distinguish. Values close to 0, such as **+1** or **-1**, show very little difference between the text and background, making it difficult to read comfortably.

Below are the recommended Lc levels for different types of text and visual elements.

| **Lc Value** | **Recommended Use** | **Notes** |
| --- | --- | --- |
| **±90** | Preferred for body text | Best for long reading. Use with fonts ≥18px/weight 300 or 14px/weight 400. Too high for large bold text. |
| **±75** | Minimum for body text | Good readability for 24px/300, 18px/400, or 14px/700. Works for most normal paragraphs. |
| **±60** | Content text | For readable non-body text like captions or subheadings. |
| **±45** | Large or bold text | Suitable for headings or icons with fine details. Around 36px/normal or 24px/bold. |
| **±30** | Less-critical text | For placeholders, disabled text, or large solid icons. Minimum 5.5px thickness. |
| **±15** | Decorative elements | For dividers or outlines. Anything below this may not be visible to many users. |

APCA is still exploratory. It’s being proposed as part of WCAG 3.0, but it isn’t a formally adopted or required method yet, and it doesn’t replace the WCAG contrast ratio above. Use it as an extra lens on real-world readability, not as your compliance baseline today.

## How to check color contrast for accessibility

Checking color contrast is a five-step process, whether you’re reviewing a single button or auditing a whole page.

1. **Identify the text/background pair.** Find every place text, icons, or UI components sit against a background color, including hover and focus states, not just the default view.
2. **Get the exact hex or RGB values.** Use your browser’s inspector or design tool’s color picker to pull the precise values for both the foreground and background. Guessing from the screen is unreliable, especially for near-miss combinations.
3. **Run the pair through a contrast check.** Enter both values into a WCAG contrast ratio calculator, or check the corresponding APCA Lc value if you’re also testing perceptual contrast.
4. **Compare against the relevant thresholds.** For WCAG, that’s 4.5:1 for normal text and 3:1 for large text and UI components at Level AA. For APCA, compare the absolute Lc value against the table above.
5. **Fix anything that fails.** Darken or lighten one of the two colors until the pair clears the threshold, then re-check. Small adjustments to a background color often fix multiple text elements at once.

The quickest way to run steps 3 and 4 is with a free color contrast checker: enter your color pair, and it tells you immediately whether it passes WCAG.

## Tools for checking color contrast

Color contrast tools help ensure your colors meet accessibility standards and stay readable. They generally fall into two categories: **design-stage tools**, which check contrast as you design, and **cross-stage testing tools**, which test finished work or live pages.

### Design-stage tools

Ideally, color contrast should be addressed at the design stage. Building it into your workflow early ensures every color choice supports readability and accessibility from the start. These tools let you check contrast as you design, helping you fix issues before they become a problem.

Recommended tools:

- **Contrast by WillowTree****:** A powerful Figma plugin that supports both the traditional **WCAG contrast ratio** and the newer **APCA method**.
- **Stark****:** A popular plugin for **Figma**, **Sketch**, and **Adobe XD**. It checks contrast ratios, simulates different types of color blindness, and offers real-time feedback on accessibility.

*Contrast by WillowTree*

### Cross-stage testing tools

Some tools work equally well during and after the design process. They’re especially useful for checking how your color choices hold up in real-world conditions, such as live websites, exported graphics, or final layouts, to ensure everything remains accessible and readable.

Recommended tools:

- **WebYes Color Contrast Checker****:** A simple online tool that checks color contrast ratios based on WCAG standards.
- **APCA Contrast Calculator****:** Uses the newer APCA model to measure contrast as humans perceive it, ideal for testing dark mode and modern designs.

Dark themes have their own contrast traps, which we unpack in dark mode accessibility.

*WebYes Color Contrast Checker*

## How to create an accessible color palette for your brand

Your brand colors are part of your identity, but they also need to work for everyone. When building your color palette, it is important to make sure the colors not only look good together but also meet contrast standards for clear readability.

Here’s how to create an accessible palette:

### Step 1: Generate an accessible color palette

Use tools like the **Venngage Accessible Color Palette Generator** to build your palette. Enter your main brand color, and the tool will create several accessible options, such as **vibrant**, **monochromatic**, or **contrasting** palettes. Then, choose the one that best suits your brand.

*Venngage Accessible Color Palette Generator*

### Step 2: Define how each color will be used

An accessible palette works best when each color has a clear purpose. Think about how your colors will appear across different types of content, such as your website, app interface, social media graphics, and marketing materials.

Here’s a simple guide:

- **Background color:** Choose a neutral or subtle tone that makes other elements stand out. It should work in both light and dark themes.
- **Text color:** Pick a shade with strong contrast against the background to keep content readable.
- **Link color:** Make sure links are easy to identify and have enough contrast with both the background and surrounding text.
- **Button or accent color:** Use a bold color for buttons, calls to action, or highlights while maintaining good contrast.
- **Overlay or image text color:** If text appears over images or videos, use overlays or shadows to keep it readable.

Once you define these roles, apply them consistently across all brand touchpoints. This keeps your colors accessible, recognisable, and easy to read whether someone is viewing your content on a screen, in an app, or on social media.

## Where to go from here

Color contrast isn’t just a design detail. It’s essential for making content both readable and interactive. Whether you’re choosing brand colors or designing a website, good contrast helps users see, understand, and engage with your content.

By testing your colors early, using the right tools, and following accessibility standards, you can create designs that look great and work well for everyone. If you want a quick answer on a specific color pair right now, run it through a free color contrast checker rather than guessing.

Contrast matters most where you control it least. Projectors and shared screens wash out colour, which is why accessible presentation design sets a higher practical bar than the WCAG minimum.

## FAQs on color contrast accessibility

**How do you fix color contrast accessibility issues?**

Identify the failing text/background pair, check its exact hex values, and adjust one of the two colors (usually by darkening text or lightening a background, or the reverse for dark mode) until it clears 4.5:1 for normal text or 3:1 for large text and UI components. Re-check after every change, since adjusting one color can affect its contrast against other elements that share it.

**What is the minimum WCAG standard for color contrast?**

Under WCAG 2.1 Level AA, normal text needs a contrast ratio of at least 4.5:1, and large text (18pt, or 14pt bold, or larger) and user interface components need at least 3:1. Level AAA raises these to 7:1 and 4.5:1.

**What colors are not good for accessibility?**

There’s no fixed list of “bad” colors on their own. What fails is a pairing without enough contrast, such as light grey text on a white background, pastel text on pastel backgrounds, or mid-tone colors placed against each other. Any two colors can work together if the contrast ratio between them clears the WCAG threshold for their use.

**What does a negative APCA Lc value mean?**

A negative Lc value means light text on a dark background, not a failing score. Lc -75 and Lc 75 represent the same contrast strength in opposite polarities, so for dark-mode design, take the absolute value and check it against the same Lc threshold table used for light backgrounds.

AUTHOR

Melwyn Joseph

Melwyn holds a Bachelor's degree in Computer Science and has been writing professionally for over 4 years. He has a strong background in SEO and is certified in web accessibility from the World Wide Web Consortium (W3C). When he's not writing about website optimisation, you can find him enjoying a game of FIFA or exploring the open world of GTA.

Check your site's accessibility in seconds

Enter website URL to scan

Please enter your website URL.

Scan now

## Keep reading

[

SEO

### Local SEO in the AI Search Era: Fundamentals and What Changes

Most people still start a local search on Google, but some now meet a business in an AI answer or a map listing first. This guide covers the local SEO fundamentals that still decide who gets found, what AI search changes, and how to measure it.

Safwana

23 min

December 04, 2026](https://www.webyes.com/blogs/local-seo/)

[

Accessibility

### VPAT vs ACR – Differences and Which One You Need

Two names, one piece of work at different stages. Here is what separates a VPAT from an ACR, and which of them a buyer is actually asking you for.

Melwyn Joseph

7 min

November 30, 2026](https://www.webyes.com/blogs/vpat-vs-acr/)

[

Accessibility

### Accessibility Conformance Report (ACR) Explained

A buyer has asked for an ACR. What should it contain, and how do you make it useful beyond filling in tables?

Melwyn Joseph

15 min

November 27, 2026](https://www.webyes.com/blogs/accessibility-conformance-report/)
