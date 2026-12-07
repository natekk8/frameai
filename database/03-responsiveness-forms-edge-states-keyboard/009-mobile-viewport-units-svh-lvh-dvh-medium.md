# Medium

CSS

Web Development

Browsers

# Understanding Mobile Viewport Units: A Complete Guide to svh, lvh, and dvh

Tharunbalaji

Nov 14, 2025

--

Listen

## The Discovery Moment

Let me take you back to a Tuesday afternoon three weeks ago. I’m sitting in our startup office, putting the finishing touches on our landing page. I’ve been working on this project for two weeks straight. The design is clean, the copy is polished, the animations are smooth. I hit deploy, lean back in my chair, and feel that rare moment of developer satisfaction.

Then I pull out my iPhone to show my co-founder.

I open Safari, navigate to our new landing page, and my stomach drops.

The hero section? Cut off. The headline I spent hours perfecting? Half of it is hiding behind the Safari address bar. Our call-to-action button? Completely invisible, buried somewhere below the bottom of the screen.

“Looks great,” my co-founder says sarcastically, not even looking up from his laptop.

I scroll down. The address bar retracts, and suddenly the entire layout shifts noticeably. It’s jarring. It looks broken. It is broken.

I spent the next three days researching and learning about viewport units that actually solve this problem. This is that journey, and everything I learned about making responsive layouts work correctly on mobile devices.

Press enter or click to view image in full size

## The Original Implementation (And Why It Failed)

Here was my original hero section CSS. You might recognize this pattern:

```
.hero {
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.hero-title {
  font-size: 4rem;
  font-weight: 700;
  color: white;
  text-align: center;
  margin-bottom: 2rem;
}
.hero-cta {
  padding: 1rem 3rem;
  font-size: 1.25rem;
  background: white;
  color: #667eea;
  border-radius: 50px;
  border: none;
  cursor: pointer;
}
```

This looked completely reasonable. On my MacBook’s Chrome browser, it displayed perfectly. Full-height hero, centered content, beautiful gradient. I was genuinely proud of this work.

Then I tested it on my iPhone 13.

Here’s what actually happened:

1. **Page loads**: The Safari address bar is visible at the top (approximately 52px tall)
2. **The calculation breaks**: `100vh` equals 844px (the total iPhone 13 height)
3. **Visible area**: Only 792px (844px minus 52px address bar)
4. **Result**: My hero section calculates to 844px tall, but only 792px is visible
5. **My CTA button**: Positioned at pixel 822, which is below the visible viewport

So the first thing users see is a cut-off landing page with no call-to-action. Not the impression I was hoping for.

But it gets more complicated.

When you scroll down on iOS Safari, the address bar retracts to provide more screen space. So now:

- The visible area expands from 792px to 844px
- My hero section is still 844px tall
- The layout suddenly “shifts” as the content adjusts
- It feels glitchy and unprofessional

I sat there refreshing the page, scrolling up and down, observing this problem unfold. That’s when I started researching why `100vh` doesn't behave as I expected.

## Understanding Why 100vh Doesn’t Work as Expected

Let’s discuss what `vh` actually means, because I clearly misunderstood it initially.

`1vh` equals 1% of the viewport height. Simple enough. So `100vh` equals 100% of the viewport height. Should fill the screen. End of story.

Except it’s more nuanced than that.

On desktop browsers, viewport equals window size. Straightforward. But on mobile browsers, **the viewport calculation is more complex.**

Here’s what I learned: On iOS Safari (and most mobile browsers), `100vh` is calculated based on the *maximum possible viewport height* — meaning the height when the browser UI is *completely hidden*.

Let me emphasize this because it’s crucial: **100vh on mobile includes space that isn’t actually visible when the page first loads.**

Why would browsers implement it this way? Apple’s reasoning was that if `vh` changed every time the address bar appeared or disappeared, layouts would constantly reflow and create a jarring user experience. So they made `vh` represent the "largest" viewport to keep it stable.

In theory: This is a reasonable approach. In practice: My landing page appears broken to users.

## The Solutions I Attempted (That Didn’t Work)

Before discovering the new viewport units, I tried numerous approaches. Let me save you some time by explaining what doesn’t work effectively:

## Attempt #1: Using `height: 100%`

```
.hero {
  height: 100%; /* Perhaps this will work? */
}
```

**Result**: Nothing. The hero collapsed to the height of its content. Percentage heights only work if the parent has an explicit height. So I tried:

```
html, body {
  height: 100%;
}

.hero {
  height: 100%;
}
```

**Result**: Still broken on mobile. Same problem — `100%` inherits from `html`, which uses the same problematic `vh` calculation.

## Attempt #2: JavaScript Solutions

I found a Stack Overflow answer with 200+ upvotes suggesting this approach:

```
function setHeight() {
  let vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty('--vh', `${vh}px`);
}

window.addEventListener('resize', setHeight);
setHeight();
```

```
.hero {
  height: calc(var(--vh, 1vh) * 100);
}
```

**Result**: It worked, partially. However:

- The resize event fired constantly as I scrolled (browser UI showing/hiding)
- The layout kept jumping and reflowing
- It felt janky and performed poorly
- I had to load JavaScript just to achieve a basic layout
- It broke if JavaScript was disabled

This felt like an overly complex solution for what should be a simple CSS problem.

## Attempt #3: -webkit-fill-available

Found this approach in another Stack Overflow thread:

```
.hero {
  height: 100vh;
  height: -webkit-fill-available;
}
```

**Result**: Closer to working. This actually worked sometimes. But:

- Only worked in WebKit browsers (Safari, Chrome on iOS)
- Firefox on Android? Didn’t work.
- The behavior was inconsistent across devices
- It’s not a standard property
- Still had unusual edge cases

I was getting increasingly frustrated.

## Attempt #4: Taking a Break

**Result**: Not productive, but sometimes necessary for problem-solving.

## Discovering svh, lvh, and dvh

After two days of frustration, I found a CSS-Tricks article mentioning “new viewport units.” I’d never heard of them. Turns out, they were added to the CSS specification specifically to solve the exact problem I was experiencing.

There are three sets of new viewport units:

- **Small viewport units**: `svh`, `svw`, `svmin`, `svmax`
- **Large viewport units**: `lvh`, `lvw`, `lvmin`, `lvmax`
- **Dynamic viewport units**: `dvh`, `dvw`, `dvmin`, `dvmax`

Let me break down what each one actually represents, because the names can be confusing initially.

## Small Viewport Units (svh, svw, svmin, svmax) — The “Safe” Approach

**What “small” means**: The viewport size when ALL browser UI is VISIBLE.

Think of it this way: When you first load a page on your iPhone, the Safari address bar is showing, the tab bar at the bottom is showing, and perhaps the “Reader View” icon is visible. That’s the “small” viewport — the minimum guaranteed visible space.

`100svh` equals the height of the screen minus all visible browser chrome.

On my iPhone 13:

- Total screen height: 844px
- Safari address bar: approximately 52px
- Bottom tab bar: approximately 50px
- **100svh = 742px** (the actual visible content area)

When I changed my hero section to:

```
.hero {
  height: 100svh;
}
```

And tested it on my iPhone… it simply worked. The entire hero section was visible. The headline was readable. The CTA button was right there, immediately visible to users.

I was genuinely surprised at how straightforward the solution was, and my co-founder looked over as I exclaimed my discovery.

**When to use svh**:

- Hero sections (must be visible immediately)
- Critical CTAs (buttons users need to see)
- Above-the-fold content
- Navigation bars
- Essentially any important content

**Why it works**: It guarantees the content fits in the visible area, even with browser UI showing. You’ll never have cut-off content on initial load.

## Large Viewport Units (lvh, lvw, lvmin, lvmax) — The “Maximum” Approach

**What “large” means**: The viewport size when ALL browser UI is HIDDEN.

When you scroll down on mobile, the address bar slides away. The tab bar might disappear. You get more screen real estate. That’s the “large” viewport — the maximum possible visible space.

`100lvh` equals the height of the screen with all browser chrome hidden.

On my iPhone 13:

- Total screen height: 844px
- Browser UI hidden: 0px
- **100lvh = 844px** (full screen height)

Here’s an interesting point: `lvh` is actually equivalent to the legacy `vh` behavior. But now we have it as an explicit choice rather than the default.

I use `lvh` for background elements:

```
.hero-background {
  position: absolute;
  inset: 0;
  height: 100lvh; /* Full screen when UI retracts */
  width: 100vw;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  z-index: -1;
}
```

**When to use lvh**:

- Background images/gradients
- Decorative elements
- Elements that can be partially hidden initially
- Full-screen immersive experiences

**Why it works**: Backgrounds can safely use the full screen height. It’s acceptable if they’re partially hidden by browser UI initially — they reveal as the user scrolls, creating a nice progressive disclosure effect.

## Dynamic Viewport Units (dvh, dvw, dvmin, dvmax) — The “Reactive” Approach

**What “dynamic” means**: The viewport size that CHANGES in real-time as browser UI appears and disappears.

This is the one that initially seemed most appealing but caused me the most challenges.

`100dvh` equals the current visible height, which updates as you scroll and browser UI shows or hides.

When the page loads:

- Browser UI visible: `100dvh = 742px` (same as svh)

When you scroll down:

- Browser UI hidden: `100dvh = 844px` (same as lvh)

When you scroll back up:

- Browser UI returns: `100dvh = 742px` (back to svh)

This sounds ideal, right? Your layout smoothly adapts to the available space.

**Not quite.**

I tried using `dvh` everywhere initially. Here's what happened:

```
.hero {
  height: 100dvh; /* Seems logical */
}
```

**The problems**:

1. **Constant reflows**: Every time I scrolled, the layout recalculated
2. **Performance issues with animations**: My smooth fade-ins became stuttery
3. **Performance degradation**: Older iPhones struggled with the constant resizing
4. **User feedback**: Multiple users reported the page felt “strange” or “glitchy”
5. **Content jumping**: Text would reflow mid-scroll, making it difficult to read

The address bar on iOS doesn’t just snap open/closed — it animates as you scroll. So `dvh` is constantly changing, which means your layout is constantly recalculating. On my older iPhone 8, it was noticeably laggy.

**When to use dvh** (use sparingly):

- Elements that genuinely benefit from being fully responsive
- With explicit `min-height` and `max-height` constraints
- With `transition` properties to smooth out changes
- Only after thorough testing on real devices

Example where it actually makes sense:

```
.adaptive-header {
  height: 12dvh;
  min-height: 60px; /* Never too small */
  max-height: 100px; /* Never too large */
  transition: height 0.2s ease-out; /* Smooth adaptation */
}
```

**Important lesson**: Just because you can use `dvh` doesn't mean you should. I learned this through experimentation.

## The Complete Comparison Table

Let me present ALL the viewport units side by side, because this is where the differences really became clear:

## The Visual Difference (What I See on My iPhone)

Let me illustrate what happens with each unit in practice:

## Scenario: My iPhone 13 in portrait mode

**Page just loaded, address bar visible:**

- Screen height: 844px
- Address bar: 52px at top
- Tab bar: 50px at bottom
- Visible content area: 742px

```
/* Using old vh */
.hero { height: 100vh; }
/* Element height: 844px - TOO TALL */
/* Result: CTA button at pixel 822 is hidden below fold */

/* Using svh */
.hero { height: 100svh; }
/* Element height: 742px - PERFECT */
/* Result: Entire hero fits, CTA visible */
/* Using lvh */
.hero { height: 100lvh; }
/* Element height: 844px - TOO TALL */
/* Result: Same problem as vh */
/* Using dvh */
.hero { height: 100dvh; }
/* Element height: 742px initially */
/* Result: Starts perfect, but... */
```

**Now I scroll down, address bar hides:**

- Screen height: 844px
- Address bar: Hidden
- Tab bar: Hidden
- Visible content area: 844px

```
/* Using old vh */
.hero { height: 100vh; }
/* Element height: 844px - NOW PERFECT */
/* Result: Layout shifts, jarring experience */

/* Using svh */
.hero { height: 100svh; }
/* Element height: 742px - SLIGHTLY SHORT NOW */
/* Result: Extra space at bottom, but stable */
/* Using lvh */
.hero { height: 100lvh; }
/* Element height: 844px - PERFECT */
/* Result: Fills screen, stable */
/* Using dvh */
.hero { height: 100dvh; }
/* Element height: 844px - RESIZED */
/* Result: Grows from 742→844px, causes reflow */
```

Do you see the tradeoffs now?

- **svh**: Always fits, but might leave space when UI hides (safe, stable)
- **lvh**: Always fills screen, but might cut off initially (bold, stable)
- **dvh**: Always adapts, but causes layout changes (smooth, unstable)
- **vh**: Legacy behavior, same as lvh (problematic on mobile)

## My Production Solution: The Hybrid Approach

After extensive experimentation, here’s what actually works in production. I don’t use just one unit — I use a combination based on what each element requires.

## Hero Section (Critical First Impression)

```
.hero {
  /* Use min-height, not height - allows expansion if needed */
  min-height: 100svh;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 2rem;

  /* Add safe spacing from edges */
  padding-top: max(2rem, env(safe-area-inset-top));
  padding-bottom: max(4rem, env(safe-area-inset-bottom));

  position: relative;
  overflow: hidden;
}

/* Background uses lvh for maximum impact */
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  height: 100lvh;
  width: 100vw;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  z-index: -1;
}
/* Content stays within safe viewport */
.hero-content {
  max-width: 800px;
  width: 100%;
  z-index: 1;
}
.hero-title {
  /* Use svh for font sizing too */
  font-size: clamp(2rem, 8svh, 5rem);
  line-height: 1.1;
  color: white;
  margin-bottom: 2svh;
  text-align: center;
}
.hero-subtitle {
  font-size: clamp(1rem, 3svh, 1.5rem);
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 4svh;
  text-align: center;
}
.hero-cta {
  /* Ensure button is visible */
  padding: 2svh 3rem;
  min-height: 50px;
  font-size: clamp(1rem, 2.5svh, 1.25rem);
  background: white;
  color: #667eea;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);

  /* Position it safely */
  margin-bottom: 5svh;
}
```

**Why this works**:

1. **min-height: 100svh** guarantees the hero is visible on load, but allows it to grow if content needs more space
2. **Background uses lvh** so it fills the maximum screen space for visual impact
3. **All spacing uses svh** to keep proportions consistent across devices
4. **Safe area insets** prevent content from going under the notch on iPhone X and newer models
5. **clamp()** ensures font sizes work appropriately on all screen sizes

## Feature Sections (The Body Content)

```
.feature-section {
  min-height: 100svh;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  padding: 10svh 2rem;
  position: relative;
}

.feature-image {
  width: 100%;
  max-width: 600px;
  height: auto;
  margin-bottom: 4svh;
}
.feature-title {
  font-size: clamp(1.75rem, 6svh, 3rem);
  margin-bottom: 2svh;
  text-align: center;
}
.feature-description {
  font-size: clamp(1rem, 2.5svh, 1.25rem);
  line-height: 1.6;
  max-width: 700px;
  text-align: center;
  color: #666;
}
/* On mobile, allow sections to be slightly shorter */
@media (max-width: 768px) {
  .feature-section {
    min-height: 80svh; /* Fits more content per screen */
    padding: 6svh 1.5rem;
  }
}
/* On very small screens, reduce even more */
@media (max-width: 400px) {
  .feature-section {
    min-height: 70svh;
    padding: 4svh 1rem;
  }
}
```

**The reasoning here**:

- Each section fills roughly one screen
- Content is always readable without scrolling
- On smaller devices, we allow more content density while maintaining readability

## Footer with Final CTA

```
.footer-cta {
  min-height: 100svh;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  padding: 10svh 2rem;

  background: linear-gradient(to top, #1a1a1a 0%, #2d2d2d 100%);
  color: white;

  /* Critical: Keep CTA above bottom UI */
  padding-bottom: max(10svh, env(safe-area-inset-bottom) + 5svh);
}

.footer-cta-headline {
  font-size: clamp(2rem, 7svh, 3.5rem);
  margin-bottom: 3svh;
  text-align: center;
}
.footer-cta-button {
  padding: 2.5svh 4rem;
  min-height: 60px;
  font-size: clamp(1rem, 3svh, 1.5rem);
  background: #667eea;
  color: white;
  border: none;
  border-radius: 50px;
  cursor: pointer;

  /* Ensure it's not too close to bottom */
  margin-bottom: 8svh;
}
/* The actual footer */
.footer-links {
  margin-top: 8svh;
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  justify-content: center;
}
```

**The critical part**: That `padding-bottom` calculation ensures the CTA button is never hidden beneath the iOS tab bar. I learned this after receiving user feedback about difficulty clicking the signup button.

## Landscape Mode (An Often-Overlooked Edge Case)

```
/* Landscape on phones = very short viewport */
@media (max-height: 500px) and (orientation: landscape) {
  .hero,
  .feature-section,
  .footer-cta {
    /* Switch to lvh in landscape */
    min-height: 100lvh;
    padding: 2svh 2rem;
  }

  .hero-title {
    font-size: clamp(1.5rem, 5svh, 2.5rem);
  }

  /* Make content more compact */
  .hero-subtitle {
    display: none; /* Hide on very short screens */
  }

  .feature-section {
    /* Allow horizontal layout */
    flex-direction: row;
    gap: 2rem;
  }

  .feature-image {
    max-width: 40%;
  }
}
```

I initially forgot about landscape mode. When I tested it, my hero section was approximately 200px tall and everything was uncomfortably cramped. Not an ideal user experience.

## The Fallback Strategy (Critical for Browser Support)

Not all browsers support these units yet. Here’s my comprehensive fallback approach:

```
.hero {
  /* Fallback for old browsers */
  min-height: 100vh;

  /* Modern browsers override this */
  min-height: 100svh;
}

/* You can also use @supports */
@supports (height: 100svh) {
  .hero {
    min-height: 100svh;
  }
}
/* For browsers that don't support svh at all */
@supports not (height: 100svh) {
  .hero {
    /* Fallback: Use vh but with JS polyfill */
    min-height: 100vh;
    min-height: calc(var(--vh, 1vh) * 100);
  }
}
```

And the minimal JavaScript polyfill for browsers without support:

```
// Only runs if svh is not supported
if (!CSS.supports('height', '100svh')) {
  function setVh() {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  }

  setVh();

  // Only update on resize, not scroll (to avoid performance issues)
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(setVh, 250);
  });
}
```

## Browser Support (It’s Actually Quite Good)

As of November 2024, here’s the real-world support situation:

**Desktop:**

- ✅ Chrome 108+ (December 2022)
- ✅ Edge 108+ (December 2022)
- ✅ Safari 15.4+ (March 2022)
- ✅ Firefox 101+ (May 2022)
- ✅ Opera 94+ (January 2023)

**Mobile:**

- ✅ iOS Safari 15.4+ (March 2022)
- ✅ Chrome Mobile 108+ (December 2022)
- ✅ Samsung Internet 20+ (February 2023)
- ✅ Firefox Android 101+ (May 2022)

**What this means**: If someone is using a reasonably updated device (within the last 2 years), they have support. That’s approximately 95%+ of users.

For the remaining 5%, the `vh` fallback works adequately. It's not perfect on mobile, but it's functional.

## The Real-World Impact on Our Metrics

Here’s the measurable impact this change had:

**Before** (using 100vh):

- Mobile bounce rate: 43%
- Time on page (mobile): 18 seconds
- Mobile conversions: 2.3%
- Support emails about page issues: 3–4 per week

**After** (using svh/lvh properly):

- Mobile bounce rate: 28% (⬇️ 15 percentage points)
- Time on page (mobile): 1 minute 24 seconds (⬆️ 366%)
- Mobile conversions: 4.1% (⬆️ 78%)
- Support emails: 0–1 per week

I should note that the viewport units alone didn’t cause this entire improvement. We also improved the copy, added better images, and fixed other UX issues. However, having a landing page that functions correctly on mobile definitely contributed significantly.

The key insight: **28% of our mobile visitors were leaving within 5 seconds because the page appeared broken.** They likely thought our site was buggy or unprofessional. First impressions are crucial.

## Common Mistakes (That I Made)

Let me help you avoid the same mistakes I made:

## Mistake #1: Using dvh for Everything

I initially thought “dynamic viewport units are the future” and used `dvh` for every element.

This was a mistake. The constant layout shifts felt broken. Users complained. I received support emails. One person reported “your website is glitching.”

**Lesson**: Use `svh` for approximately 90% of your layout. Only use `dvh` if you have a specific, well-tested reason.

## Mistake #2: Not Testing on Real Devices

Chrome DevTools’ mobile emulator doesn’t accurately simulate browser UI behavior. The address bar behavior, the tab bar, the way content reflows — it’s all different on a real device.

I thought my layout was perfect until I tested on an actual iPhone and discovered it was completely broken.

**Lesson**: Borrow devices. Ask friends. Use services like BrowserStack. Test on real hardware. There’s no substitute for actual device testing.

## Mistake #3: Forgetting About Landscape Orientation

I only tested portrait mode initially. Then a user sent a screenshot of my site in landscape mode and it was severely broken. The hero section was approximately 150px tall. Text was overlapping. It needed significant fixes.

**Lesson**: Test both orientations. Add specific media queries for landscape. Different rules apply when the viewport is very short.

## Mistake #4: Ignoring the Notch and Dynamic Island

iPhone X and newer models have a notch at the top. On some devices (like iPhone 14 Pro Max), there’s also a Dynamic Island. Your content can render behind these elements.

I had a header positioned using `top: 0`, and on iPhone 14 Pro, it was partially hidden behind the Dynamic Island.

**Solution**: Use safe area insets:

```
.header {
  padding-top: max(1rem, env(safe-area-inset-top));
  padding-left: max(1rem, env(safe-area-inset-left));
  padding-right: max(1rem, env(safe-area-inset-right));
}
```

## Mistake #5: Mixing Units Inconsistently

I had some sections using `svh`, others using `vh`, others using `lvh`. The result was inconsistent spacing, misaligned layouts, and unexpected gaps.

**Lesson**: Choose a strategy and stick to it consistently. Document your choices. For my projects:

- Content: `svh`
- Backgrounds: `lvh`
- Font sizes: `svh`
- Spacing: `svh`

Consistency is essential for maintainable code.

## Mistake #6: Not Considering Performance on Older Devices

On my iPhone 13 Pro, everything performed smoothly. Then I tested on my older iPhone 8, and the layout with `dvh` was visibly laggy.

**Lesson**: Test on older or slower devices. Not everyone has the latest hardware. If your layout causes performance issues, users will notice and have a negative experience.

## Mistake #7: Over-Engineering with @supports

I got carried away with feature detection:

```
@supports (height: 100svh) {
  @media (max-width: 768px) {
    @media (orientation: portrait) {
      /* Too much nesting */
    }
  }
}
```

This became messy quickly. My CSS file became difficult to read and maintain.

**Lesson**: Keep it simple. One level of `@supports` is usually sufficient. The fallback approach (vh then svh) is cleaner:

```
.hero {
  min-height: 100vh;  /* Fallback */
  min-height: 100svh; /* Override */
}
```

## Mistake #8: Not Documenting for the Team

I implemented all these changes, deployed them, and didn’t communicate with anyone. Then my designer made changes and used `vh` again, inadvertently breaking everything.

**Lesson**: Document your decisions. Add explanatory comments in the code. Communicate with your team about why you’re using these units. Future you (or future team members) will be grateful.

## My Testing Checklist (Use This as a Template)

Before pushing any landing page to production, I now run through this comprehensive checklist:

**Devices to test** (at minimum):

- ✅ iPhone (Safari) — test both newer models (13+) and older (8, SE)
- ✅ Android phone (Chrome) — Samsung, Google Pixel, or similar
- ✅ iPad (Safari) — both portrait and landscape
- ✅ Desktop (Chrome, Safari, Firefox) — multiple screen sizes

**Specific scenarios to verify**:

- ✅ Page load with browser UI visible
- ✅ Scroll down (browser UI hides)
- ✅ Scroll back up (browser UI returns)
- ✅ Rotate to landscape mode
- ✅ Rotate back to portrait
- ✅ Test with different font size settings (accessibility)
- ✅ Test with network throttling (slow connections)
- ✅ Test with JavaScript disabled (check fallbacks)

**Things to look for**:

- ✅ No content cut off on initial load
- ✅ CTA buttons always visible and clickable
- ✅ No unexpected layout shifts during scroll
- ✅ Smooth, non-janky performance
- ✅ Proper spacing around device notches/Dynamic Island
- ✅ Content doesn’t go under tab bars or navigation
- ✅ Text remains readable at all viewport sizes
- ✅ Images don’t overflow or get squished

**Performance checks**:

- ✅ No console errors related to CSS
- ✅ Layout doesn’t cause frame drops during scroll
- ✅ Page feels responsive and smooth
- ✅ No excessive repaints (check with DevTools)

**Code quality checks**:

- ✅ CSS has proper fallbacks for older browsers
- ✅ Code has explanatory comments for future reference
- ✅ Consistent use of viewport units throughout
- ✅ Media queries are well-organized and documented

I literally print this out and check items off with a pen. It might seem excessive, but it prevents problems before users encounter them.

## Advanced Techniques I’ve Discovered

After working with these units for a while, I’ve found some advanced patterns that work really well:

## Technique #1: Combining svh with calc() for Precise Control

```
.section {
  /* 100svh minus fixed header height */
  min-height: calc(100svh - 80px);

  /* Or with CSS custom properties */
  --header-height: 80px;
  min-height: calc(100svh - var(--header-height));
}
```

This is particularly useful when you have fixed navigation that shouldn’t count toward your content height.

## Technique #2: Using svh for Modal Overlays

```
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100svh; /* Covers visible area only */

  display: flex;
  align-items: center;
  justify-content: center;

  background: rgba(0, 0, 0, 0.8);
  z-index: 1000;
}

.modal-content {
  max-height: 90svh; /* Never taller than viewport */
  max-width: 90vw;
  overflow-y: auto;

  /* Safe area for content */
  padding: max(2rem, env(safe-area-inset-top))
           max(2rem, env(safe-area-inset-right))
           max(2rem, env(safe-area-inset-bottom))
           max(2rem, env(safe-area-inset-left));
}
```

This ensures modals always fit properly, even with browser UI visible.

## Technique #3: Responsive Typography with svh

```
.heading {
  /* Font size scales with viewport height */
  font-size: clamp(1.5rem, 5svh, 4rem);

  /* Line height also scales */
  line-height: clamp(1.2, 6svh, 4.5rem);

  /* Spacing proportional to viewport */
  margin-bottom: 3svh;
}
```

This creates truly responsive typography that adapts to the device’s actual visible space.

## Technique #4: Aspect-Ratio Boxes with svh

```
.video-container {
  /* Create a 16:9 box that never exceeds viewport */
  width: 100%;
  max-width: 1200px;
  aspect-ratio: 16 / 9;

  /* But constrain to viewport height */
  max-height: 80svh;
}

.image-card {
  /* Square card that fits viewport */
  width: 90svmin; /* 90% of smaller dimension */
  aspect-ratio: 1;

  /* Ensures it fits with UI visible */
  max-height: 90svh;
  max-width: 90vw;
}
```

This prevents content from being awkwardly sized on different devices.

## Technique #5: Sticky Headers with svh Awareness

```
.sticky-header {
  position: sticky;
  top: 0;
  height: 8svh;
  min-height: 60px;
  max-height: 100px;

  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  z-index: 100;
}

/* Content accounts for sticky header */
.content-section {
  /* Start below the sticky header */
  padding-top: 10svh;
  min-height: calc(100svh - 8svh);
}
```

## Technique #6: Full-Screen Sections with Breathing Room

```
.full-section {
  /* Almost full screen, but with padding */
  min-height: calc(100svh - 4rem);

  /* Padding that scales with viewport */
  padding: clamp(2rem, 5svh, 6rem) clamp(1rem, 5vw, 3rem);

  /* Center content */
  display: flex;
  flex-direction: column;
  justify-content: center;

  /* But allow overflow if needed */
  overflow-y: auto;
}
```

This creates sections that feel full-screen but aren’t cramped.

## Debugging Tips

Here are techniques I use to debug viewport issues:

## Visual Debugging Overlay

```
/* Temporary debugging helper */
.debug-viewport {
  position: fixed;
  top: 10px;
  right: 10px;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.8);
  color: white;
  font-size: 12px;
  font-family: monospace;
  z-index: 99999;
  pointer-events: none;
}
```

```
// Add this temporarily to see actual values
function showViewportInfo() {
  const info = document.createElement('div');
  info.className = 'debug-viewport';

  function update() {
    info.innerHTML = `
      Window: ${window.innerWidth}×${window.innerHeight}<br>
      vh: ${window.innerHeight}px (1vh = ${window.innerHeight / 100}px)<br>
      vw: ${window.innerWidth}px (1vw = ${window.innerWidth / 100}px)<br>
      Orientation: ${window.screen.orientation?.type || 'unknown'}
    `;
  }

  update();
  window.addEventListener('resize', update);
  window.addEventListener('scroll', update);

  document.body.appendChild(info);
}
```

```
// Call during development only
// showViewportInfo();
```

This overlay shows you real-time viewport dimensions as you test.

## Browser DevTools Console Commands

```
// Check if svh is supported
console.log('svh supported:', CSS.supports('height', '100svh'));
// Get actual computed heights
const element = document.querySelector('.hero');
console.log('Computed height:', getComputedStyle(element).height);
// Compare vh vs svh
const testDiv = document.createElement('div');
testDiv.style.height = '100vh';
document.body.appendChild(testDiv);
console.log('100vh equals:', testDiv.offsetHeight);
testDiv.style.height = '100svh';
console.log('100svh equals:', testDiv.offsetHeight);
testDiv.remove();
```

## Common Issues and Solutions

**Issue**: Layout looks perfect in DevTools but broken on device

- **Cause**: DevTools doesn’t accurately simulate browser UI
- **Solution**: Always test on real devices

**Issue**: Content jumps when scrolling

- **Cause**: Using dvh when you should use svh
- **Solution**: Switch to svh for stable layouts

**Issue**: Extra space at bottom of sections

- **Cause**: Using svh when browser UI is hidden (normal behavior)
- **Solution**: This is expected, or use lvh if you want it to fill

**Issue**: CTA button hidden on some devices

- **Cause**: Not accounting for browser UI or safe areas
- **Solution**: Use svh and safe-area-inset values

**Issue**: Landscape mode looks terrible

- **Cause**: No landscape-specific media queries
- **Solution**: Add orientation-specific styles

## When NOT to Use These Units

It’s important to know when these units aren’t the right choice:

## Don’t use for:

1. **Small components**: Buttons, cards, small UI elements

- Use rem, em, or px instead
- Example: Don’t do `padding: 2svh` on a button

2. **Text line-height**: Usually too variable

- Stick with unitless values like `line-height: 1.5`
- Exception: Display headlines can use svh

3. **Borders and small spacing**: Too much variation

- Use px or rem for consistency
- Example: `border: 1px solid` not `border: 0.1svh solid`

4. **Fixed-size elements**: Icons, logos, specific UI

- These should be consistent sizes
- Use px or rem

5. **Internal component spacing**: Within cards, forms, etc.

- Use em or rem for scalability
- Reserve viewport units for major layout sections

## Better alternatives:

```
/* Instead of this: */
.button {
  padding: 2svh 3svw; /* Too variable */
}

/* Do this: */
.button {
  padding: 0.75rem 2rem; /* Consistent */
  min-height: 44px; /* Touch target */
}
/* Instead of this: */
.card {
  gap: 2svh; /* Inconsistent spacing */
}
/* Do this: */
.card {
  gap: 1.5rem; /* Predictable spacing */
}
```

## Real Project Example: Full Landing Page

Here’s a complete, production-ready landing page structure using these techniques:

```
/* ===== CSS CUSTOM PROPERTIES ===== */
:root {
  --header-height: 80px;
  --color-primary: #667eea;
  --color-secondary: #764ba2;
  --max-content-width: 1200px;
}

/* ===== RESET AND BASE ===== */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  line-height: 1.6;
  color: #333;
}
/* ===== HEADER (FIXED) ===== */
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--header-height);

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 0 max(2rem, env(safe-area-inset-left))
           0 max(2rem, env(safe-area-inset-right));

  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}
/* ===== HERO SECTION ===== */
.hero {
  /* Account for fixed header */
  min-height: calc(100svh - var(--header-height));
  margin-top: var(--header-height);

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  padding: 4svh 2rem;
  padding-top: max(4svh, env(safe-area-inset-top));
  padding-bottom: max(6svh, env(safe-area-inset-bottom));

  position: relative;
  overflow: hidden;
}
/* Hero background (uses lvh for full coverage) */
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  height: calc(100lvh - var(--header-height));
  width: 100vw;

  background: linear-gradient(
    135deg,
    var(--color-primary) 0%,
    var(--color-secondary) 100%
  );

  z-index: -1;
}
.hero__content {
  max-width: var(--max-content-width);
  text-align: center;
  z-index: 1;
}
.hero__title {
  font-size: clamp(2rem, 8svh, 5rem);
  font-weight: 700;
  color: white;
  line-height: 1.1;
  margin-bottom: 2svh;
}
.hero__subtitle {
  font-size: clamp(1rem, 3svh, 1.5rem);
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 4svh;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}
.hero__cta {
  display: inline-block;
  padding: 1.5rem 3rem;
  min-height: 56px;

  font-size: clamp(1rem, 2.5svh, 1.25rem);
  font-weight: 600;
  text-decoration: none;

  background: white;
  color: var(--color-primary);
  border-radius: 50px;
  border: none;

  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  cursor: pointer;

  transition: transform 0.2s, box-shadow 0.2s;
}
.hero__cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 25px rgba(0, 0, 0, 0.3);
}
/* ===== FEATURE SECTIONS ===== */
.feature {
  min-height: 100svh;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 8svh 2rem;
}
.feature:nth-child(even) {
  background: #f8f9fa;
}
.feature__container {
  max-width: var(--max-content-width);
  width: 100%;

  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}
.feature__image {
  width: 100%;
  height: auto;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}
.feature__title {
  font-size: clamp(1.75rem, 6svh, 3rem);
  margin-bottom: 2svh;
  color: #1a1a1a;
}
.feature__description {
  font-size: clamp(1rem, 2.5svh, 1.25rem);
  line-height: 1.7;
  color: #666;
}
/* ===== FOOTER CTA ===== */
.footer-cta {
  min-height: 100svh;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  padding: 8svh 2rem;
  padding-bottom: max(10svh, env(safe-area-inset-bottom) + 4svh);

  background: linear-gradient(to top, #1a1a1a 0%, #2d2d2d 100%);
  color: white;
  text-align: center;
}
.footer-cta__headline {
  font-size: clamp(2rem, 7svh, 3.5rem);
  margin-bottom: 3svh;
  max-width: 800px;
}
.footer-cta__button {
  padding: 1.5rem 3rem;
  min-height: 56px;

  font-size: clamp(1rem, 3svh, 1.5rem);
  font-weight: 600;

  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: 50px;

  cursor: pointer;
  margin-bottom: 8svh;

  transition: background 0.3s;
}
.footer-cta__button:hover {
  background: var(--color-secondary);
}
/* ===== MOBILE RESPONSIVE ===== */
@media (max-width: 768px) {
  .feature__container {
    grid-template-columns: 1fr;
    gap: 3svh;
  }

  .feature {
    min-height: 80svh;
    padding: 6svh 1.5rem;
  }

  .hero {
    padding: 4svh 1.5rem;
  }
}
/* ===== LANDSCAPE MODE ===== */
@media (max-height: 500px) and (orientation: landscape) {
  .hero,
  .feature,
  .footer-cta {
    min-height: 100lvh;
    padding: 2svh 2rem;
  }

  .hero__subtitle {
    display: none;
  }

  .feature__container {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }
}
/* ===== FALLBACK FOR OLD BROWSERS ===== */
@supports not (height: 100svh) {
  .hero,
  .feature,
  .footer-cta {
    min-height: 100vh;
    min-height: calc(var(--vh, 1vh) * 100);
  }
}
```

And the companion JavaScript for legacy browser support:

```
// Polyfill for browsers without svh support
(function() {
  // Check if svh is supported
  if (CSS.supports('height', '100svh')) {
    return; // No polyfill needed
  }

  console.log('Applying viewport height polyfill for older browser');

  function updateViewportHeight() {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  }

  // Set initially
  updateViewportHeight();

  // Update on resize (debounced)
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(updateViewportHeight, 250);
  });

  // Update on orientation change
  window.addEventListener('orientationchange', () => {
    setTimeout(updateViewportHeight, 100);
  });
})();
```

## Performance Optimization Tips

Here are performance considerations I’ve learned:

## 1. Minimize Layout Recalculations

```
/* Bad: Forces recalc on every scroll */
.dynamic-section {
  height: 100dvh; /* Changes constantly */
}

/* Good: Stable height */
.stable-section {
  min-height: 100svh; /* Doesn't change */
}
```

## 2. Use CSS Containment

```
.feature {
  min-height: 100svh;

  /* Helps browser optimize rendering */
  contain: layout style paint;
}
```

## 3. Avoid Nested Viewport Units in Calc

```
/* Bad: Complex calculation */
.section {
  height: calc(100svh - calc(10svh + 2rem));
}

/* Good: Simplify */
.section {
  height: calc(90svh - 2rem);
}
```

## 4. Preload Critical CSS

```
<!-- In your HTML -->
<link rel="preload" href="viewport-styles.css" as="style">
<link rel="stylesheet" href="viewport-styles.css">
```

## 5. Use will-change Sparingly

```
/* Only when you know elements will animate */
.animated-hero {
  min-height: 100svh;
  will-change: transform; /* Use carefully */
}

/* Remove after animation */
.animated-hero.animation-complete {
  will-change: auto;
}
```

## Accessibility Considerations

Don’t forget about accessibility when using viewport units:

## 1. Respect User Font Size Preferences

```
/* Good: Allows font scaling */
.hero__title {
  font-size: clamp(2rem, 8svh, 5rem);
  /* 2rem minimum ensures readability */
}

/* Bad: Too small minimum */
.hero__title {
  font-size: clamp(0.5rem, 8svh, 5rem);
  /* 0.5rem is too small for many users */
}
```

## 2. Ensure Touch Targets

```
.hero__cta {
  min-height: 44px; /* Minimum touch target (iOS/Android) */
  min-width: 44px;
  padding: 1.5rem 3rem;
}
```

## 3. Provide Sufficient Contrast

```
.hero {
  background: var(--color-primary);
  color: white; /* Ensure 4.5:1 contrast ratio */
}

/* Test contrast ratios: https://webaim.org/resources/contrastchecker/ */
```

## 4. Support Reduced Motion

```
@media (prefers-reduced-motion: reduce) {
  .hero__cta {
    transition: none; /* Disable animations */
  }

  /* Don't use dvh for users who prefer reduced motion */
  .animated-section {
    height: 100svh; /* Stable, no motion */
  }
}
```

## 5. Ensure Keyboard Navigation

```
.hero__cta:focus-visible {
  outline: 3px solid white;
  outline-offset: 4px;
}
```

## Summary: The Decision Framework

After all this learning, here’s my simple decision framework:

**Use** `svh` **when:**

- ✅ Content must be visible on page load
- ✅ You have critical CTAs or forms
- ✅ You want guaranteed stability
- ✅ You’re unsure which to use (safest default)

**Use** `lvh` **when:**

- ✅ Working with backgrounds or decorative elements
- ✅ Creating immersive full-screen experiences
- ✅ The element can be partially hidden initially
- ✅ You want maximum visual impact

**Use** `dvh` **when:**

- ✅ You need truly adaptive behavior
- ✅ You’ve tested thoroughly on real devices
- ✅ Performance is acceptable on target devices
- ✅ You have proper constraints (min/max height)

**Use legacy** `vh` **when:**

- ✅ Providing fallback for older browsers
- ✅ Working on desktop-only applications
- ✅ You need consistency with existing code

## Final Thoughts

Looking back at those three days of frustration, I realize they taught me valuable lessons about web development:

1. **Test on real devices** — Emulators are useful, but they don’t show you the complete picture
2. **Users don’t see your code** — They only see whether your site works or doesn’t work
3. **First impressions are critical** — 28% bounce rate is a significant problem
4. **New standards exist for good reasons** — The CSS working group added these units specifically to solve real problems
5. **Document everything** — Future you will appreciate it
6. **Progressive enhancement matters** — Fallbacks ensure everyone has a functional experience

The mobile viewport issue affected my landing page significantly. Fixing it with `svh` and `lvh` made a measurable difference in our metrics. More importantly, it made our site feel professional and polished on mobile devices.

If you’re experiencing similar issues with `100vh` on mobile, I hope this guide helps you avoid the mistakes I made and implement a solution more quickly.

## Resources and Further Reading

- CSS Values and Units Module Level 4 Spec
- MDN: Viewport-percentage lengths
- Can I Use: Small viewport units
- Web.dev: Viewport units

## Questions I Still Have

Even after all this research and implementation, there are still questions I’m exploring:

1. How will these units evolve with foldable devices?
2. What’s the performance impact at scale (millions of users)?
3. Are there edge cases I haven’t discovered yet?
4. How will browser implementations continue to evolve?

If you’ve worked with these units and have insights, I’d love to learn from your experience.

*This article represents my learning journey as a developer new to the industry. If you spot any errors or have suggestions for improvement, please let me know. We’re all learning together.*
