# App design guide: UX, UI and usability rules

Blog / Apps

# App design guide: UX, UI and what makes an app easy to use

Posted 5 Dec 2026Updated 6 Dec 2026By Ian NaylorApps

Short answer

- UX (user experience) is how the app works for someone trying to get a job done. UI (user interface) is what they see and tap. You need both, and UX comes first.
- Apple’s default control size on iPhone is 44 by 44 points. Android’s guidance is a touch target of at least 48 by 48 dp, with 8 dp or more between targets.
- WCAG 2.2, the current version of the accessibility standard most accessibility laws point to, asks for a text contrast ratio of at least 4.5:1 and targets of at least 24 by 24 CSS pixels at level AA.
- Default body text is 17 pt on iPhone (minimum 11 pt). Android’s guidance is body text no smaller than 12 sp, and Material’s Body Large style is 16 sp.
- The European Accessibility Act has applied to consumer services such as e-commerce and banking since 28 June 2025. Microenterprises providing services are exempt.
- Jakob Nielsen’s research found that 5 test users uncover about 85% of usability problems. One user finds about 31%.
- Design tools start free. Figma and Penpot have free plans, Sketch starts at $12 per editor a month billed yearly, and Balsamiq at $16 per editor a month billed annually.

An app is easy to use when people can do what they came to do without stopping to think about the app. That’s the whole test. Everything in this guide is a way of passing it: buttons big enough to hit, text big enough to read, navigation that stays put, forms that don’t fight back.

We’ve run an app platform since 2011 and published thousands of apps to the App Store and Google Play.

The good news about app design is that most of the hard questions already have published answers. Apple and Google both tell you, in numbers, how big a button should be.

The W3C tells you how much contrast text needs. You mostly have to read them and then do what they say.

So this guide is built on those sources. Every figure below was checked on its source page on 5 December 2026 and is linked where I use it. Where something is my opinion from 15 years of building apps, I say so.

## What is the difference between UX and UI design?

UX design decides what the app does and in what order. UI design decides what each screen looks like. UX stands for user experience and UI stands for user interface, and the two get lumped together as “UX/UI” so often that people assume they’re one job.

Take a coffee shop ordering app. The UX questions are things like: can a regular reorder yesterday’s flat white in 2 taps? Do we ask for an account before or after they’ve seen the menu? What happens when the shop is closed?

The UI questions come after: what colour is the order button, how big is the menu photo, which font.

|  | UX (user experience) | UI (user interface) |
| --- | --- | --- |
| Answers | What can people do here, and how many steps does it take? | What does each screen look like, and how does it respond to a tap? |
| Typical output | User flows (the path through a task), wireframes (plain box-and-line sketches of screens), test notes | Colours, type, icons, spacing, finished screen designs, a component library |
| Goes wrong when | People can’t find the thing, or give up halfway | People can’t read it, can’t hit it, or don’t trust it |
| Tested by | Watching someone try a task | Checking sizes and contrast against the platform figures |

My view: UX mistakes cost more.

A beautiful screen in the wrong place in the flow still loses the customer. An ugly screen that gets them to the result in 10 seconds keeps them. So sketch the flow before anyone opens a colour picker.

Planning the flow belongs to the scoping stage, which our guide to how to plan an app covers in full.

## What makes an app easy to use?

An app is easy to use when it behaves the way people already expect, tells them what’s happening, and lets them undo mistakes. The best-known checklist for this is older than the smartphone.

Jakob Nielsen published his 10 usability heuristics on 24 April 1994, and Nielsen Norman Group last reviewed them on 30 January 2024. A heuristic is a rule of thumb. Here are the 10, with what each means on a phone.

1. **Visibility of system status.** Show that the tap registered. A spinner, a tick, “Order sent”.
2. **Match between the system and the real world.** Use your customers’ words. If they say “basket”, the button says “basket”.
3. **User control and freedom.** Give people a way back and a way to undo.
4. **Consistency and standards.** A back arrow goes back. A bin deletes. Do what the platform does.
5. **Error prevention.** Grey out dates you can’t book, so the error never happens.
6. **Recognition rather than recall.** Show the options. Don’t make people remember a code from 2 screens ago.
7. **Flexibility and efficiency of use.** Let regulars take shortcuts, like “reorder”.
8. **Aesthetic and minimalist design.** Every extra element competes with the one that matters.
9. **Help users recognise, diagnose and recover from errors.** Say what went wrong in plain words and what to do next.
10. **Help and documentation.** If help is needed, make it searchable and short.

Number 4 does the most work.

Your customers use plenty of other apps every day, and the big ones follow Apple’s and Google’s conventions. Every time your app does something its own way, you’re asking a new user to learn it. Sometimes that’s worth it. Usually it isn’t.

## What are Apple’s Human Interface Guidelines and Material Design?

They’re the two rulebooks. Apple’s Human Interface Guidelines (the HIG) describe how apps should look and behave on iPhone, iPad, Mac, Apple Watch, Apple TV and Vision Pro. Google’s Material Design is the design system behind Android, now in its third version, Material 3.

Both are free to read. Both come with ready-made components (buttons, tab bars, switches, date pickers) that developers get for nothing when they build with the platform’s own tools. That’s the practical reason to follow them: the standard components already meet the size, contrast and accessibility figures, so you’d have to work to get them wrong.

Both changed their look in 2025.

Apple previewed Liquid Glass on 9 June 2025, a translucent material for controls and navigation that arrived with iOS 26 and the other 26-numbered releases. Google announced Material 3 Expressive on 13 May 2025, tied to Android 16 and Wear OS 6. If your designer’s reference screenshots are older than that, they’re out of date.

|  | Apple Human Interface Guidelines | Material Design 3 (Android) |
| --- | --- | --- |
| Current look | Liquid Glass, previewed 9 June 2025 and introduced with iOS 26 | Material 3 Expressive, announced 13 May 2025, with Android 16 |
| System font | SF Pro | Roboto |
| Unit of measurement | Points (pt) | dp for layout, sp for text |
| Default control or touch target | 44 by 44 pt (minimum 28 by 28 pt) | At least 48 by 48 dp |
| Default body text | 17 pt (minimum 11 pt) | Body Large 16 sp; body no smaller than 12 sp |
| Main navigation on a phone | Tab bar floating at the bottom of the screen | Navigation bar with 3 to 5 destinations |
| Layout grid | About 12 pt of padding around controls with a visible edge, about 24 pt around ones without | 8 dp grid, 4 dp for small elements such as icons |

Sources for the table: Apple’s HIG pages on accessibility, typography and tab bars; Android’s pages on accessible apps, grids and units, themes and the navigation bar; and the Material type scale in Google’s Material Components documentation.

A quick word on those units, because they confuse everyone once.

Phone screens pack different numbers of pixels into the same physical space, so neither platform measures in pixels. Apple uses points. Android uses dp (density-independent pixels), where 1 dp is roughly 1 pixel on a 160 dpi screen, and sp for text, which is the same size as a dp by default but grows with the font size the user has chosen in their phone’s settings.

On iPhone, App Review makes following them close to compulsory.

Apple reviews every app, and section 4 of its App Review Guidelines calls its design rules “minimum standards for approval”. Guideline 4.2 says an app should have features, content and UI that lift it “beyond a repackaged website”.

Whether you design once or twice depends on how the app is built, which our guide to native vs cross-platform apps explains.

## How big should buttons and touch targets be in an app?

Make anything tappable at least 44 by 44 points on iPhone and 48 by 48 dp on Android. A touch target is the area that responds to a finger, which can be bigger than the icon you can see.

Apple’s HIG accessibility page gives a default control size of 44 by 44 pt on iOS and iPadOS, with 28 by 28 pt as the minimum. Android’s accessibility guidance recommends at least 48 by 48 dp and adds that larger is better. Google’s accessibility help suggests 8 dp or more of space between targets.

WCAG, the web accessibility standard, has 2 figures of its own. Success criterion 2.5.8 (level AA) asks for at least 24 by 24 CSS pixels, with exceptions for things like links inside a sentence. Criterion 2.5.5 (level AAA) asks for 44 by 44.

| Source | Figure | Status |
| --- | --- | --- |
| Apple HIG, iPhone and iPad | 44 by 44 pt default, 28 by 28 pt minimum | Platform guidance |
| Apple HIG, Apple Watch | 44 by 44 pt default, 28 by 28 pt minimum | Platform guidance |
| Apple HIG, Vision Pro | 60 by 60 pt default, 28 by 28 pt minimum | Platform guidance |
| Apple HIG, Apple TV | 66 by 66 pt default, 56 by 56 pt minimum | Platform guidance |
| Android developer guidance | At least 48 by 48 dp | Platform guidance |
| Google accessibility help | 8 dp or more between targets | Platform guidance |
| WCAG 2.2, criterion 2.5.8 | At least 24 by 24 CSS pixels | Level AA |
| WCAG 2.2, criterion 2.5.5 | At least 44 by 44 CSS pixels | Level AAA |

The simple rule I’d give a designer: build to the platform figures, and you clear the WCAG AA figure with room to spare. The small “x” that closes a pop-up is where this most often fails. Keep the icon small if you like, and give it a full 44 by 44 point tappable area.

Position matters too. Android’s layout guidance says to keep essential interactions, such as the main navigation, in a reachable part of the screen. On a large phone held in one hand, that means the bottom half.

Here’s every figure in this guide in one place. Filter it by platform or by what you’re checking.

Design figures finder

App design figures: Apple, Android, WCAG and the law in one table

Pick a topic, tick what you need, and see every published figure with a link to the page it comes from.

## How should app navigation work?

Put your 3 to 5 most-used sections in a bar at the bottom of the screen, label each one, and keep that bar visible. Both platforms recommend it for phones.

Apple calls it a tab bar. Its tab bar guidance says a tab bar is for moving between sections and never for actions, that fewer tabs are generally easier to get around, and that you shouldn’t hide or disable a tab even when its section is empty (explain why it’s empty instead). It also warns against overflow: too many tabs on an iPhone pushes the extras into a “More” tab, where people don’t notice them.

Android calls it a navigation bar. Google’s developer guidance says to use it for 3 to 5 destinations of equal importance, on compact window sizes (phones, in plain terms), with the same destinations on every screen.

| Pattern | What it is | Use it when |
| --- | --- | --- |
| Tab bar (Apple) or navigation bar (Android) | A row of labelled icons along the bottom of a phone screen | The app has 3 to 5 main sections people switch between |
| Sidebar or navigation rail | A column of sections down the side | Tablets and wide screens. On iPad the tab bar sits near the top and can convert to a sidebar |
| Drill-down (stack) | Tap a list item, go deeper, swipe or tap back | Inside each section: list, then detail, then edit |
| Modal sheet | A panel that slides over the screen for one self-contained task | Short tasks like “add a card” that should be finished or cancelled |
| Search | A search field or a dedicated search tab | Catalogues, menus or content too big to browse. iOS can place a search tab at the end of the tab bar |

Three opinions from experience.

First, label the tabs. An icon that’s obvious to you is a puzzle to a new customer.

Second, don’t put an action such as “Scan” or “Add” in the tab bar on iPhone unless it truly opens a section, because Apple’s guidance says actions belong in a toolbar.

Third, if you can’t get the app down to 5 sections, that’s a scope problem and worth solving before design starts.

Tablets and foldables need a second layout. Android sorts screens into 3 window size classes: Compact, Medium and Expanded. Apple’s tab bar guidance suggests a default of 5 or fewer tabs on iPad if you let people pick their own, so the phone and tablet versions stay in step.

## Should an app look different on iPhone and Android?

Keep the UX the same on both and let the UI follow each platform in a few specific places. The flow, the screens and the words stay identical. What changes is how people go back and how the icon is shaped and tinted.

So if you’re asking about app UI for Android, the answer is one design plus a short list of Android checks.

|  | iPhone | Android |
| --- | --- | --- |
| Going back | A Back button at the leading edge of the top toolbar. Many apps add a swipe from the side as a shortcut | A system Back on every screen, either a button in the system navigation bar or an inward swipe from the left or right edge |
| Back on the first screen | No Back button, as there’s no earlier screen to return to | Back from the start screen leaves the app. The Up arrow in the app bar never does |
| App icon artwork | Square, 1024 by 1024 px. The system rounds the corners | Adaptive icon: 2 layers at 108 by 108 dp, with the logo inside the central 66 by 66 dp |
| Icon shape | Rounded square on every iPhone | Set by the phone maker’s mask, for example a circle on one phone and a squircle on another |
| Themed icons | Default, dark, clear and tinted appearances | A monochrome layer lets the icon take the user’s theme colour, from Android 13 |

Sources: Apple’s HIG pages on toolbars, gestures and app icons; Android’s pages on gesture navigation, navigation principles and adaptive icons.

### Android checks

- **Press Back on every screen.** Android has had full gesture navigation since Android 10, and Back has to do something sensible everywhere, including halfway through a form.
- **Keep controls off the side edges.** Google warns that the back swipe can clash with app controls near the left and right edges. Move them in, or tell the system to leave those areas alone.
- **Support the back preview.** Google calls it predictive back: the swipe shows where it will land before the user lets go. Since Android 15 the system animations appear for apps that opt in, and Google’s back gesture guide strongly recommends adding support as soon as possible.
- **Check the icon in a circle.** A logo that touches the edges gets clipped by a round mask.

### iPhone checks

- **Use the standard Back and Close buttons.** Apple’s toolbar guidance says to prefer the standard symbols over a text label reading “Back” or “Close”.
- **Write alert buttons Apple’s way.** Its alerts guidance puts the default button on the trailing side of a row, always titles the cancel button “Cancel”, and says to avoid showing an alert when the app starts.

The rest of this guide (tap sizes, contrast, labelled tabs, forms that keep their labels) applies on both. Those are the app UI best practices that matter most on any phone.

Whether you build these differences once or twice comes down to the framework, which React Native vs Flutter compares. And sketch the flow first: our guide on how to make a wireframe shows how.

## How do you design app onboarding and permission requests?

Keep onboarding short, let people try the app before you ask for anything, and ask for each permission at the moment it’s needed. Onboarding is the first-run experience: the screens someone sees between installing the app and using it properly.

Apple’s onboarding guidance is blunt about it. If you need an onboarding flow, make it brief, and teach by letting people do the thing.

Postpone any setup that isn’t essential, and choose sensible defaults so most people can start straight away. Keep licence agreements out of the flow. If there’s a tutorial, let people skip it, and don’t show it again next time.

### Do you need a sign-up screen first?

Only if the app is useless without an account. Apple’s App Review guideline 5.1.1(v) says that if an app doesn’t have significant account-based features, people should be able to use it without logging in. The same guideline says that if you offer account creation, you must offer account deletion inside the app.

For a restaurant app, that means showing the menu first and asking for details at checkout. People who can see what they’re getting sign up more willingly than people facing a form.

### When should the app ask for permissions?

A permission is the system pop-up that asks whether an app may use notifications, location, the camera, contacts and so on. The user’s answer is hard to reverse (they’d have to dig through Settings), so you get roughly one good shot.

Apple’s privacy guidance says to request permission only when the app clearly needs it, ideally when someone uses the feature that depends on it, and to avoid asking at launch unless the app can’t function otherwise. Ask for location when they tap “Find my nearest branch”. The request then explains itself.

You also write a short sentence that appears inside the pop-up, which Apple calls a purpose string. Apple’s own good example is “The app records during the night to detect snoring sounds.” Its bad example is “Microphone access is needed for a better experience.”

One trap. If you show your own explainer screen before the system pop-up, Apple says it should have a single button with a word like “Continue”, and no other actions. For tracking requests in particular, Apple lists designs that get apps rejected, including offering a reward for saying yes and showing a fake copy of the alert.

What you collect also has to match what your privacy policy says, which is covered in our app privacy policy guide.

## How do you design app forms people will finish?

Ask for less, show the right keyboard, keep labels visible, and tell people what went wrong in words. Typing on glass is the slowest thing anyone does in an app, so every field you remove is a gift.

Apple’s text field guidance covers the mechanics:

- **Label the field.** Placeholder text (the grey hint inside a field) disappears when someone starts typing, so Apple suggests a separate label as well. Otherwise people forget what the box was for halfway through.
- **Show the right keyboard.** A number pad for a phone number. The email keyboard, with the @ key, for an email address.
- **Hide passwords** with a secure field.
- **Validate at the right time.** Apple’s example: check an email address when the person moves to the next field, but check a new username or password before they move on.
- **Add a clear button** so a mistake doesn’t mean holding down delete.

WCAG adds a few rules that are just good manners. Criterion 1.3.5 (level AA) says the purpose of fields that collect information about the user should be identifiable by software, which is what lets a phone autofill a name, address or card. Criterion 1.4.1 (level A) says colour can’t be the only way you signal something, so a red border alone doesn’t count as an error message.

My own rules for forms:

- Use a picker, a toggle or a list wherever the answer is one of a known set. Dates, times, sizes, quantities.
- One column. Top to bottom. No side-by-side fields on a phone except things like expiry date and security code.
- Put the error next to the field, in text, saying what to do: “Enter a mobile number with 11 digits”.
- Never clear a form because one field was wrong.
- Offer Apple Pay or Google Pay at checkout if you take payments. The best form is no form.

## What does accessibility mean for an app, and is it a legal requirement?

Accessibility means people with disabilities can use the app: people who can’t see the screen well or at all, can’t hear audio, can’t make precise taps, or find dense screens hard to follow. Whether it’s a legal requirement depends on who you are and where you sell, and for a growing number of businesses the answer is yes.

The World Health Organization’s disability fact sheet estimates 1.3 billion people, about 1 in 6 of us, experience significant disability. The UK government’s accessibility guidance says at least 1 in 5 people in the UK have a long-term illness, impairment or disability. And everyone is temporarily impaired sometimes: bright sun on the screen, one hand full of shopping, a cracked display.

### What is WCAG?

WCAG is the Web Content Accessibility Guidelines, published by the W3C, the body that sets web standards. It’s the yardstick the laws below refer to. According to the W3C’s WCAG overview, version 2.2 was published on 5 October 2023, has 13 guidelines, adds 9 success criteria to version 2.1, and is also an ISO standard (ISO/IEC 40500:2025).

Each success criterion has a level: A (the basics), AA (what laws usually ask for) or AAA (the strictest). WCAG was written for web content, and the W3C publishes a companion document, WCAG2ICT, on applying it to native apps.

The criteria a small app team will meet most often:

- **Contrast (1.4.3, AA).** Text needs a contrast ratio of at least 4.5:1 against its background. Large text, which WCAG defines as at least 18 point or 14 point bold, needs 3:1. The contrast ratio compares how light the text is with how light the background is, from 1:1 (invisible) up to 21:1 (black on white).
- **Non-text contrast (1.4.11, AA).** Icons and the edges of controls need 3:1 against what’s next to them.
- **Resize text (1.4.4, AA).** Text can be enlarged to 200% without losing content or function.
- **Use of colour (1.4.1, A).** Colour is never the only signal.
- **Orientation (1.3.4, AA).** Don’t lock the app to portrait or to sideways unless that orientation is essential.
- **Target size (2.5.8, AA).** At least 24 by 24 CSS pixels.

### Which accessibility features are built into phones?

Both platforms ship with assistive tools, and your app either cooperates with them or breaks them.

- **Screen readers** read the screen aloud and let people move around by gesture: VoiceOver on Apple devices, TalkBack on Android. They depend on every button and image having a text description. Android’s guidance says to describe the purpose (“Submit”), leave out the word “button”, and mark purely decorative images so the reader skips them.
- **Larger text.** Apple’s HIG suggests letting people enlarge text by at least 200%. On iPhone the system text-size setting takes body text from 14 pt at the smallest setting to 53 pt at the largest accessibility size.
- **Voice and switch control.** Voice Control on Apple, and Voice Access and Switch Access on Android, let people run an app without touching the screen. Android’s advice: don’t make a gesture such as a swipe the only way to do something.
- **Dark interface, reduced motion, captions.** System settings your app should respect.

Apple now puts this on the store page.

Its Accessibility Nutrition Labels let you declare support for 9 features: VoiceOver, Voice Control, Larger Text, Dark Interface, Differentiate Without Color Alone, Sufficient Contrast, Reduced Motion, Captions and Audio Descriptions. Apple says the labels are voluntary to start and that, over time, developers will be required to share these details to submit apps and updates. It promises “ample time” before then and gives no date.

### What does the law say?

I’m not a lawyer and this is a summary, so check your own position. These are the 3 rules that come up most for apps.

| Law | Who it covers | Standard and dates |
| --- | --- | --- |
| European Accessibility Act (Directive (EU) 2019/882) | Certain products and consumer services in the EU. The European Commission’s list includes e-commerce, banking services, e-books and passenger transport | Applies to services provided to consumers after 28 June 2025. Microenterprises providing services (fewer than 10 people and turnover or balance sheet of no more than EUR 2 million) are exempt |
| ADA Title II web and mobile app rule (US) | State and local governments, including apps a private company runs on their behalf | WCAG 2.1 level AA. After an interim final rule published on 20 April 2026, the dates are 26 April 2027 for governments serving 50,000 or more people and 26 April 2028 for smaller ones and special districts |
| Public Sector Bodies (Websites and Mobile Applications) (No. 2) Accessibility Regulations 2018 (UK) | UK public sector websites and mobile apps | WCAG 2.2 level AA, plus a published accessibility statement. GOV.UK says the regulations build on existing duties under the Equality Act 2010 |

If you sell to consumers in the EU and you’re bigger than a microenterprise, the European Accessibility Act is the one to read first. If you’re a 3-person business, you may be exempt, and I’d still build to the AA figures. They cost almost nothing at design time and a lot to bolt on afterwards.

The wider set of rules an app has to meet is in our app legal requirements guide.

## Which fonts, text sizes and colours should an app use?

Use the system font unless your brand font is truly readable at small sizes, keep body text at the platform default, and pick colours by contrast ratio before taste.

### Fonts and sizes

The system font is SF Pro on iPhone and iPad, and Roboto on Android. Google says Roboto is freely available to all apps, and SF Pro is the font Apple’s own text styles are built on.

Apple’s typography guidance says to keep the number of typefaces down even in a heavily customised interface, because mixing too many hides the hierarchy. One family, 2 or 3 weights, is plenty.

| Text | iPhone and iPad | Android (Material 3) |
| --- | --- | --- |
| Default body size | 17 pt | Body Large 16 sp, Body Medium 14 sp |
| Smallest recommended | 11 pt | Body no smaller than 12 sp. The smallest Material style, Label Small, is 11 sp |
| Largest headline style | Large Title 34 pt at the default setting | Display Large 57 sp |
| Body text across the user’s size settings | 14 pt at the smallest setting to 53 pt at the largest accessibility size | Follows the user’s font size setting when sizes are given in sp |

Sources: Apple’s typography page, Android’s accessibility design guidance, and the Material type scale.

The row that catches teams out is the last one. Your design looks perfect at the default size.

Then someone’s dad opens it with text set to the largest size and the price wraps onto 3 lines and the button label is cut off. Test at the biggest setting early.

Android’s guidance is firm on the mechanism: always give font sizes in sp, so they follow the user’s setting.

### Colour

Start with contrast. Body text at 4.5:1 or better, icons and control edges at 3:1.

Android’s developer guidance uses the same thresholds: 4.5:1 for text smaller than 18 sp (or bold text smaller than 14 sp), 3:1 for anything larger.

A pale grey caption on white is the classic failure. It looks refined in a mock-up and vanishes outdoors.

Apple’s colour guidance adds 4 habits worth copying:

- Don’t use the same colour to mean different things. If green means “tap me”, it can’t also mean “in stock”.
- Don’t rely on colour alone. Pair it with a label or a shape, for people with colour blindness.
- Check what a colour means where you sell. Apple’s example is red, which signals danger in some cultures and good things in others.
- Test in different light. Colours look darker and more muted in bright sun.

On Liquid Glass surfaces, Apple also advises using colour sparingly and saving it for things that need emphasis, such as the primary action.

How many colours? My rule is one brand colour for actions, one for alerts, and a set of greys. Android can also build a colour scheme from the user’s wallpaper on Android 12 and later, and Google’s themes guidance says to have your own theme as a fallback where that isn’t available.

## Does your app need dark mode?

Yes, if you can. Dark mode (Apple’s name) or dark theme (Android’s) is a system setting that swaps light backgrounds for dark ones, and Apple says people often choose it as their default. An app that stays bright white at midnight feels broken to them.

Android has had a system dark theme since Android 10. Google lists 3 benefits: it can cut power use by a significant amount depending on the screen technology, it helps people with low vision or sensitivity to bright light, and it’s easier on the eyes in a dark room. Its design guidance says dark theme is often the most requested app feature, and advises against locking an app to light.

The 2 platforms differ on one detail.

Apple’s dark mode guidance says to avoid an app-specific appearance setting, because people then have 2 settings to manage and may think the app is ignoring their system choice. Google recommends following the system setting and says in-app controls are also a good idea. Following the system by default satisfies both.

Practical rules, mostly from Apple’s page:

- **Check contrast again in dark.** Apple says no lower than 4.5:1, and to aim for 7:1 with custom colours, especially for small text.
- **Use the system’s named colours** where you can. These are colours defined by role (“label”, “background”) that switch automatically between light and dark. Hard-coded colour values don’t.
- **Dim bright images.** A product photo on a pure white background glows in dark mode. Apple suggests darkening it slightly.
- **Test with the Auto setting,** which switches between light and dark as conditions change through the day, possibly while your app is open.
- **Check the logo.** A dark logo on a dark header disappears. You’ll probably need a light version.

Dark mode is cheap if you plan it from day 1 and fiddly to add later, because every colour in the app needs a partner. Decide before the first screen is designed.

## What is a design system, and do you need one?

A design system is a shared kit of parts: the colours, text styles, spacing and components (buttons, cards, form fields) an app is built from, with rules for using them. Its purpose is that screen 40 looks and behaves like screen 1.

The pieces usually have 3 layers:

- **Tokens.** Named values, like “primary colour” or “space medium”, used in place of raw numbers. Change the token once and every screen updates.
- **Components.** Buttons, inputs, list rows, each with its states: normal, pressed, disabled, loading, error.
- **Patterns.** How components combine for common jobs, such as a checkout or an empty screen.

Android’s guidance draws a neat line between a style and a theme: Body Large is a style, while Light and Dark are themes. A theme is the whole set swapped at once.

A first app can borrow one. Apple’s HIG and Material Design are design systems, and they come with working components.

Start with one of them and change the colours, type and corner shapes to fit your brand. Google’s Material Theme Builder, a Figma plugin, builds a custom theme with matching light and dark colour schemes, according to Android’s themes guidance.

A custom design system earns its cost when several designers and developers work on the same product for years, or when one brand runs across many apps. Before that, it’s a way of spending the budget on something customers never see.

This is also where route matters.

With a no-code app builder, ours included, the components arrive ready-made, so your design decisions are mostly structure, content, colours and imagery. With a custom build, every one of those components is a decision and a cost. With AI coding tools, you get whatever the tool’s default component kit produces unless you tell it otherwise, which is one of the things covered in can AI build an app.

Build it yourself

App builder

You build a branded app on AppBuild.diy: bookings, loyalty, ordering, push notifications and more, no code.

Free for up to 10 app users, then $49 or $99 a month

Start building freeSee what the builder does →

## Which app design tools should you use, and what does app design cost?

For a small project, Figma’s free plan or a single paid seat is usually enough. The alternatives are worth knowing if you want open source, a one-off licence or quick wireframes.

Prices below are each vendor’s published list price on 5 December 2026, in US dollars as shown on their pages.

| Tool | Best for | Free option | Paid from |
| --- | --- | --- | --- |
| Figma | Screen design, prototypes and developer handoff in the browser | Starter plan, free, with unlimited drafts | Professional lists a Full seat at $16 a month, a Dev seat at $12 and a Collab seat at $3. Organization is $55 per Full seat a month, billed annually |
| Sketch | Screen design on a Mac | No free plan. 30-day free trial, no card needed | Standard $12 per editor a month, billed yearly. Professional $24. A Mac-only licence is $120 per seat with 1 year of updates |
| Penpot | Open-source design tool with no lock-in | Professional plan, $0, up to 8 team members | Unlimited $7 per editor a month, capped at $175 a month for the whole team |
| Balsamiq | Fast, deliberately rough wireframes | 14-day trial, no card needed | Starter $16 per editor a month on annual billing ($192 a year), up to 10 projects |
| Axure RP | Detailed prototypes with logic and conditions | Not stated on the pricing page | Pro $29 per user a month, Team $49 |
| ProtoPie | High-fidelity prototypes that respond like a real app | Free plan: 2 prototypes, 8 scenes each | Basic $25 a month for 1 seat, Pro $47 per editor a month |

Two caveats. Figma’s, Axure’s and ProtoPie’s pages switch between monthly and annual billing, and I’ve quoted the figure each page displayed, so check which one you’re looking at before you buy. And Apple publishes iOS UI kits for Figma and Sketch on its Design Resources page, so don’t pay anyone to redraw a standard tab bar.

If you’re a founder sketching your own idea, start on paper, then Balsamiq or Figma’s free plan. A wireframe that takes 20 minutes is easy to throw away, and throwing away early versions is the point.

### What does it cost to have an app designed?

Design is usually priced as part of the build. In our own cost calculator for custom apps, the design line is $3,000 for a basic design on one platform ($4,000 for both iOS and Android), $6,000 for standard ($7,000 for both) and $9,000 for high-end ($10,000 for both).

Those are our numbers, and other studios price differently. The useful point is the shape: the jump from basic to high-end is $6,000, and adding the second platform is $1,000. Polish costs more than reach.

On the app builder route you design by arranging and branding pre-built screens yourself. The builder is free for up to 10 app users, then $49 a month or $299 a year for up to 1,000.

App cost calculator

Back

Estimate **$0**

Send this estimate to our team

We’ll check it against what you’ve told us and reply within 1 working day to book a short scoping call, then confirm a fixed quote.

Your name
Work email

Company (optional)
Phone (optional)

Anything else we should know? (optional)

Your answers and estimate are included automatically.

### Thanks, we’ve got your estimate.

We’ll reply within 1 working day to book a short scoping call, then confirm a fixed quote.

Estimates are a guide. All prices are in US dollars. Open the calculator on its own page.

The full breakdown by route is in how much it costs to build a mobile app in 2026, and if you’re pricing up a designer or studio, see how much app developers charge.

## How do you test whether an app design works?

Hand the app to 5 people who’ve never seen it, give each a task, and watch without helping. That’s a usability test, and it’s the cheapest research you’ll ever do.

The number 5 comes from Jakob Nielsen’s article Why you only need to test with 5 users, published on 18 March 2000.

His data showed a single test user reveals about 31% of a design’s usability problems, and 5 reveal about 85%. After that you mostly watch the same problems again. His advice is to spend the budget on several small rounds: test with 5, fix what you found, test again with 5 more.

The exception he gives is an app with very different groups of users. A booking app has customers and staff, and they use different screens. For 2 groups he suggests 3 or 4 people from each.

### How to run a 30-minute usability test

1. **Pick 3 tasks** that matter to the business. “Book a haircut for Saturday.” “Find out if you’ve earned a free coffee.” “Change your delivery address.”
2. **Find people like your customers.** Your co-founder doesn’t count, and your mum only counts if she’s the target market.
3. **Give the task and go quiet.** Ask them to think out loud. When they get stuck, don’t rescue them. The silence is where the findings are.
4. **Write down where they hesitated,** what they tapped that wasn’t tappable, and the words they used for things.
5. **Fix the problems that 2 or more people hit,** then run it again.

You can do this with a clickable prototype (linked screens in a design tool that behave like an app) before a line of code exists. That’s the cheapest moment to find out the navigation is wrong.

### What the free tools catch

People find the flow problems. Software finds the measurement problems.

Google’s Accessibility Scanner app, which the Android accessibility guidance points to, checks an Android app’s text contrast on a real phone. Apple’s Accessibility Inspector, part of its developer tools, checks contrast against the WCAG AA values.

Then do the 4 checks no tool does for you.

Turn the screen reader on and try to complete a purchase with your eyes shut. Set text to the largest size. Switch to dark mode. Take the phone outside.

Usability is one part of testing. Crashes, devices and store review are covered in our guide on how to test an app, and what to measure once real customers arrive is in the mobile app analytics guide.

## What are the most common app design mistakes?

The common mistakes are small and boring, which is why they survive to launch. The same dozen turn up whoever built the app.

- **Tiny tap areas.** Close buttons, “edit” links and icon-only controls under the 44 pt and 48 dp figures.
- **Low-contrast text.** Light grey on white, or brand colour on brand colour, under 4.5:1.
- **A sign-up wall on first launch.** Asking for an account before showing what the app does.
- **Every permission at once.** Notifications, location and tracking pop-ups stacked on the first screen, before the person has a reason to say yes.
- **Icons with no labels.** Especially in the main navigation.
- **Navigation that moves.** A tab bar that disappears on some screens, or tabs that change depending on where you are.
- **Placeholder-only forms.** The label vanishes on the first keystroke.
- **Colour as the only signal.** A red outline with no message.
- **Text that doesn’t grow.** Fixed sizes that ignore the user’s setting, or layouts that break when text gets bigger.
- **No empty, loading or error states.** The designer drew the screen with 6 perfect orders in it. A new customer sees a blank white page.
- **A website in an app’s clothes.** Tiny links, pinch-to-zoom pages, a web footer. Apple’s guideline 4.2 exists for this.
- **No dark version,** or one where the logo and half the icons vanish.
- **Designing only for the newest phone.** Then the main button sits under the keyboard on a small one.

AI-built apps have their own flavour of this. The screens usually look polished, because the tools start from a decent component kit.

The gaps are in the states and the edges: what happens on an error, on a small phone, with large text. If that’s your situation, when to hire a developer for your AI-built app covers when a second pair of eyes pays for itself.

Score your own app against the checks in this guide. It takes about 15 minutes with the phone in your hand.

App design review

App design review: 17 checks with the phone in your hand

Open your app on a real phone and answer yes, no or not sure. You get a design score out of 100, what to fix first, and a report you can copy or print for your designer or developer.

Design problems are also one of the less obvious reasons apps lose users after launch, which is the subject of why apps fail. And once the design holds up, the next steps are publishing to the stores and getting the store page right, which our app store optimisation guide covers.

## More in this guide

- Best 3D CAD apps for beginners: 10 free and paid picks for 2026
- AI app UI generators: tools that design app screens from a prompt
- App accessibility checklist: WCAG, VoiceOver, TalkBack and the law
- App design trends for 2026: what's changing on iOS and Android
- App icon generator: free tools that make every icon file (2026)
- How to make an app icon: design rules, ideas and mockups (2026)
- App onboarding best practices: patterns, permissions and sign-up
- App style guide: colours, fonts and components for your app
- App UI design inspiration: real screens and where to find more
- Free app UI kits and templates (Figma, iOS and Android)
- App UX case studies: what real redesigns changed and why
- How to design an app in Figma (free template included)
- App design mistakes to avoid: 14 that cost you users, and the fixes
- How to design a splash screen for your app: sizes, timing and rules
- The best free design tools for app graphics (2026)
- PWA UX best practices: designing a progressive web app people use

## FAQ

### What is the difference between UX and UI design?

UX (user experience) design decides what an app does and how many steps each task takes. UI (user interface) design decides how each screen looks and responds. UX is tested by watching people use the app, and UI is checked against size and contrast figures.

### What is the minimum touch target size for a mobile app?

Apple’s Human Interface Guidelines give a default control size of 44 by 44 points on iPhone, with a 28 by 28 point minimum. Android’s guidance is at least 48 by 48 dp. WCAG 2.2 asks for 24 by 24 CSS pixels at level AA and 44 by 44 at level AAA.

### What font size should an app use?

The default body size is 17 pt on iPhone, with an 11 pt minimum. On Android, Material’s Body Large style is 16 sp and Google’s guidance is body text no smaller than 12 sp. Text should also grow with the size the user has set on their phone.

### What contrast ratio does app text need?

WCAG 2.2 level AA asks for at least 4.5:1 for normal text and 3:1 for large text (18 point, or 14 point bold). Icons and control edges need 3:1. Apple suggests aiming for 7:1 with custom colours in dark mode.

### Do I have to follow Apple’s Human Interface Guidelines?

The HIG is guidance, but Apple reviews every app and its App Review Guidelines set minimum design standards for approval. Guideline 4.2 says an app should go beyond a repackaged website. Following the HIG is the simplest way to pass.

### Is app accessibility a legal requirement?

It depends on who you are and where you operate. The European Accessibility Act has applied to consumer services such as e-commerce and banking since 28 June 2025, with an exemption for microenterprises providing services. US state and local government apps and UK public sector apps have their own rules based on WCAG level AA, so take legal advice for your own case.

### How many tabs should an app have?

Google’s guidance for the Android navigation bar is 3 to 5 destinations of equal importance. Apple says fewer tabs are generally easier to get around and warns against overflow into a “More” tab. In practice, aim for 3 to 5 on a phone.

### Does my app need dark mode?

It should follow the phone’s light or dark setting if you can manage it. Android has had a system dark theme since Android 10 and Google advises against locking an app to light. Dark Interface is also one of the accessibility features Apple lets you declare on your App Store page.

### How many people do I need for a usability test?

5 people per round. Jakob Nielsen’s research found that 5 users uncover about 85% of usability problems and that several small rounds beat one large one. If your app has 2 distinct groups, such as customers and staff, test 3 or 4 from each.

### Do I need a separate design for iPhone and Android?

No. Keep the same flow and screens on both, then adjust a few platform details: Android needs a working system Back on every screen and an adaptive icon, and iPhone apps should use Apple’s standard Back button and alert layout. Tap sizes, contrast and labelled navigation apply on both.

### Which tool should I use to design an app?

Figma runs in the browser and has a free Starter plan. Penpot is a free, open-source alternative, Sketch is Mac-based from $12 per editor a month billed yearly (with a 30-day free trial), and Balsamiq is quick for rough wireframes from $16 per editor a month on annual billing.

Last Updated on December 6, 2026 by Ian Naylor

← PreviousWhy apps fail: the mistakes behind it and how to avoid them

Next →App legal requirements: privacy, terms, IP and compliance

On this page

1. What is the difference between UX and UI design?
2. What makes an app easy to use?
3. What are Apple’s Human Interface Guidelines and Material Design?
4. How big should buttons and touch targets be in an app?
5. How should app navigation work?
6. Should an app look different on iPhone and Android?
7. How do you design app onboarding and permission requests?
8. How do you design app forms people will finish?
9. What does accessibility mean for an app, and is it a legal requirement?
10. Which fonts, text sizes and colours should an app use?
11. Does your app need dark mode?
12. What is a design system, and do you need one?

AppBuild.diy

**Build your branded app free, live on iOS, Android and the web.**

No code, no developers, free for up to 10 app users.

Start building free
