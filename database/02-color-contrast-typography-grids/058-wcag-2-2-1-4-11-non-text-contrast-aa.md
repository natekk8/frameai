# WCAG 2.2 1.4.11 Non-text Contrast (AA): Determining Required Visual Indicators and Adjacent Colors — Web accessibility

CHAPTER 28 / WCAG 1.4.11

# WCAG 2.2 1.4.11 Non-text Contrast (AA): Determining Required Visual Indicators and Adjacent Colors

Covers WCAG 2.2 1.4.11 (AA), which applies to user interface component boundaries, icons, state indicators, and meaningful graphics. Explains why necessity must be determined before calculating contrast, the adjacent-color comparison and no-rounding rules, a 6-screen comparison of two local variants, a common practice lab, observed results verified across 3 independent runs, and 8 static checklist items.

First published
:   2026-11-22

Last updated
:   2026-12-06

 All chapters

SERIES 01

Web accessibility

WCAG 1.4.11LEVEL AA2026-11-22

All chaptersCurrent chapter 28/88⌄

## Getting started

1. 01Getting Started with Web Accessibility: How to Design Evaluations with WCAG and AIPublished

## A perceivable web

2. 02Alternative Text: Conveying What an Image DoesPublished
3. 03Recorded Audio and Silent Video: Getting the Same Information Through Different PathsPublished
4. 04Prerecorded Captions: Conveying Dialogue and Important Sounds TogetherPublished
5. 05Conveying On-Screen Information Too: Audio Description and Media Alternatives (WCAG 1.2.3)Published
6. 06Captions (Live) (SC 1.2.4): Determining Live-Broadcast Applicability and Checking On-Screen SynchronizationPublished
7. 07Conveying On-Screen Failure Notices Through Sound: Audio Description (Prerecorded) (SC 1.2.5)Published
8. 08Conveying Prerecorded Video Audio in Sign Language (SC 1.2.6)Published
9. 09Adding Extended Audio Description to Videos Without Enough Room to Explain (SC 1.2.7)Published
10. 10Capturing On-Screen Information Missing from Captions in a Media Alternative (SC 1.2.8)Published
11. 11Delivering Live Audio Changes as Text (SC 1.2.9)Published
12. 12Making Relationships Conveyed by Tables Readable in Other Ways (SC 1.3.1)Published
13. 13Aligning the Meaning of Visual Order and Reading Order (SC 1.3.2)Published
14. 14Pairing Button Names with Location, Shape, and Color Instructions (SC 1.3.3)Published
15. 15Preserving View and Operation in Portrait and Landscape (SC 1.3.4)Published
16. 16Aligning Visible Labels with Programmatically Determined Input Purpose (SC 1.3.5)Published
17. 17Conveying the Purpose of Regions and Controls Beyond Role (SC 1.3.6)Published
18. 18Conveying Meaning Encoded in Color with Other Visual Cues (SC 1.4.1)Published
19. 19Stopping Automatically Started Audio Within the Page (SC 1.4.2)Published
20. 20Checking Text-to-Background Contrast by Size and State (SC 1.4.3)Published
21. 21Preserving Content and Controls When Resizing Text to 200% (SC 1.4.4)Published
22. 22Verify Presentation and Exceptions Before Locking Text into Images (SC 1.4.5)Published
23. 23WCAG 2.2 Success Criterion 1.4.6 Contrast (Enhanced): The 7:1 and 4.5:1 Thresholds, Exceptions, and Calculation PrinciplesPublished
24. 24WCAG 2.2 Success Criterion 1.4.7: Low or No Background Audio (AAA)Published
25. 25WCAG 2.2 Success Criterion 1.4.8 Visual Presentation (AAA): Mechanisms to Achieve All Five Conditions Together and Measurement BoundariesPublished
26. 26Distinguishing General Text from Essential Presentation Before Using Images of Text (SC 1.4.9)Published
27. 27WCAG 2.2 1.4.10 Reflow (AA): Preserving Information and Functionality at 320 CSS Pixels WidthPublished
28. 28WCAG 2.2 1.4.11 Non-text Contrast (AA): Determining Required Visual Indicators and Adjacent ColorsPublished
29. 29WCAG 2.2 Success Criterion 1.4.12 Text Spacing (Level AA)Published
30. 30WCAG 2.2 Success Criterion 1.4.13 Content on Hover or Focus (AA) GuidePublished

## An operable web

31. 31WCAG 2.2 Success Criterion 2.1.1 Keyboard (Level A): Evaluating Focus Reachability Separately from Functional OperationPublished
32. 32WCAG 2.2 Success Criterion 2.1.2 No Keyboard Trap (Level A)Published
33. 33WCAG 2.2 Success Criterion 2.1.3 Keyboard (No Exception) — Complete AAA Level GuidePublished
34. 34WCAG 2.2 2.1.4 Character Key Shortcuts (Level A): Giving Users Control Without Banning ShortcutsPublished
35. 35WCAG 2.2 Success Criterion 2.2.1 Timing Adjustable: Understanding Turn Off, Adjust, Extend, and Exception BoundariesPublished
36. 36WCAG 2.2.2 Pause, Stop, Hide (Level A) Complete Guide: Criteria for Controlling Movement and Auto-UpdatingPublished
37. 37WCAG 2.2 Success Criterion 2.2.3 No Timing (AAA): Evaluation Criteria Distinguishing Finite Extension from Unlimited CompletionPublished
38. 38WCAG 2.2 Success Criterion 2.2.4 'Interruptions' (AAA): Pre-Occurrence Postponement or Suppression Is the Standard, Not a Close ButtonPublished
39. 39WCAG 2.2 Success Criterion 2.2.5 Re-authenticating (AAA): Preserving Data and Task Context After ExpiryPublished
40. 40WCAG 2.2 Success Criterion 2.2.6 Timeouts (AAA) Complete Guide: The Boundary Between Inactivity Warnings and Preservation Beyond 20 HoursPublished
41. 41WCAG 2.2 Success Criterion 2.3.1: Three Flashes or Below Threshold (Level A)Published
42. 42WCAG 2.2 2.3.2 Three Flashes (AAA): Frequency Threshold Without Size or Luminance Exceptions and Offline Time-Trace EvaluationPublished
43. 43Complete Guide to WCAG 2.2 Success Criterion 2.3.3 Animation from Interactions (AAA)Published
44. 44WCAG 2.2 Success Criterion 2.4.1 Bypass Blocks: Shared Multi-Page Blocks and Verifying Actual Focus MovementPublished
45. 45WCAG 2.2 Success Criterion 2.4.2 Page Titled (Level A): Designing and Evaluating Document Titles That Describe Purpose, Not Just PresencePublished
46. 46WCAG 2.2 Success Criterion 2.4.3 "Focus Order" (Level A): Designing and Verifying Keyboard Navigation That Preserves Task ContextPublished
47. 47WCAG 2.2 2.4.4 Link Purpose (In Context) (Level A): Why Some 'Read more' Links Pass While Others FailPublished
48. 48WCAG 2.2 Success Criterion 2.4.5 Multiple Ways (AA): More Than One Way to Locate a Page and Evaluation BoundariesPublished
49. 49WCAG 2.2 Success Criterion 2.4.6 Headings and Labels (AA): How to Reveal Topic and Purpose in ContextPublished
50. 50WCAG 2.2 Success Criterion 2.4.7 Focus Visible (AA): Keyboard Focus Visibility and Evidence-Based EvaluationPublished
51. 51WCAG 2.2 Success Criterion 2.4.8 Location (AAA): Understanding and Evaluating Location Information Within a Set of Web PagesPublished
52. 52WCAG 2.2 2.4.9 Link Purpose (Link Only): Mechanisms and Verification for Identifying Purpose Without ContextPublished
53. 53WCAG 2.2 2.4.10 Section Headings (AAA): Understanding Headings That Reveal Document Structure and BoundariesPublished
54. 54WCAG 2.2 2.4.11 Focus Not Obscured (Minimum) (AA)Published
55. 55WCAG 2.2 Success Criterion 2.4.12 Focus Not Obscured (Enhanced) (AAA)Published
56. 56WCAG 2.2 Success Criterion 2.4.13 Focus Appearance (AAA): Verifying Keyboard Focus Effectiveness Through Area and State-Change ContrastPublished
57. 57WCAG 2.2 Success Criterion 2.5.1 Pointer Gestures (Level A): Providing Simple Single-Pointer Alternatives for Multipoint and Path-Based OperationsPublished
58. 58WCAG 2.2 Success Criterion 2.5.2 Pointer Cancellation (Level A): Four Design Paths to Undo an Accidental PressPublished
59. 59Understanding and Static Inspection of WCAG 2.2 2.5.3 Label in NamePublished
60. 60WCAG 2.2 Success Criterion 2.5.4 Motion Actuation (Level A)Published
61. 61WCAG 2.2 2.5.5 Target Size (Enhanced) (AAA): Understanding Pointer Active Regions and the Four ExceptionsPublished
62. 62WCAG 2.2 2.5.6 Concurrent Input Mechanisms (AAA): Designing So Switching Between Keyboard and Mouse Is Never BlockedPublished
63. 63WCAG 2.2 Success Criterion 2.5.7 Dragging Movements (AA): Non-Dragging Single-Pointer Alternatives and a Real Card Example ComparisonPublished
64. 64WCAG 2.2 Success Criterion 2.5.8 Target Size (Minimum) — 24×24 CSS Pixels and Geometric Evaluation of the Five ExceptionsPublished

## An understandable web

65. 65WCAG 2.2 Success Criterion 3.1.1 Language of Page (Level A)Published
66. 66WCAG 2.2 3.1.2 Language of Parts (AA): Making Language Changes Within a Document Programmatically DeterminablePublished
67. 67WCAG 2.2 Success Criterion 3.1.3 Unusual Words (AAA): A Mechanism for Identifying Specific DefinitionsPublished
68. 68WCAG 2.2 Success Criterion 3.1.4 Abbreviations (Level AAA): The Difference Between Opening a Button and Knowing What an Abbreviation MeansPublished
69. 69WCAG 2.2 SC 3.1.5 Reading Level (AAA): The Boundary Between Technical Primary Text and Supplemental ExplanationPublished
70. 70WCAG 2.2 SC 3.1.6 Pronunciation (AAA): Evaluating Words Whose Meaning Depends on Reading and Verification RoutesPublished
71. 71WCAG 2.2 SC 3.2.1 On Focus: Designing So Focus Movement Alone Does Not Change ContextPublished
72. 72WCAG 2.2 Success Criterion 3.2.2 On Input (Level A): Why Setting Changes Must Be Announced Before Changing ContextPublished
73. 73WCAG 2.2 SC 3.2.3 Consistent Navigation (AA): Criteria and Inspection Methods for Preserving the Relative Order of Repeated NavigationPublished
74. 74WCAG 2.2 SC 3.2.4 Consistent Identification (AA): Designing Identical Functions to Be Recognizable EverywherePublished
75. 75WCAG 2.2 3.2.5 Change on Request (AAA): Judging Automatic Context Changes and Verifying Turn-Off MechanismsPublished
76. 76WCAG 2.2 SC 3.2.6 Consistent Help (Level A) — Maintaining the Relative Order of Repeated Help MechanismsPublished
77. 77Accessibility Chapter 77: SC 3.3.1 Error Identification (A) — Clearly Communicating Automatically Detected Input Errors in TextPublished
78. 78WCAG 2.2 SC 3.3.2 Labels or Instructions (A): Purpose and Conditions Every User Needs Before InputPublished
79. 79WCAG 2.2 SC 3.3.3 Error Suggestion (AA): Going Beyond Error Alerts to Provide Actionable Correction CluesPublished
80. 80WCAG 2.2 SC 3.3.4 Error Prevention (Legal, Financial, Data) (AA)Published
81. 81Help (WCAG 2.2 SC 3.3.5, AAA): Task-Relevant Explanations and Preserving Task ContextPublished
82. 82WCAG 2.2 SC 3.3.6 Error Prevention (All) (AAA): Three Safeguards for Every Information-Submission Form and the Boundary of Single-Page ReviewPublished
83. 83WCAG 2.2 SC 3.3.7 Redundant Entry (Level A): Reusing Prior Information in the Same Process and a Six-Frame Local ComparisonPublished
84. 84Chapter 84. Accessible Authentication (Minimum) — SC 3.3.8 (AA)Published
85. 85Chapter 85. WCAG 2.2 SC 3.3.9 Accessible Authentication (Enhanced) (AAA) — Decision Criteria for Non-Cognitive Alternatives and Completion AssistancePublished

## A robust web

86. 86WCAG 2.2 SC 4.1.2 Name, Role, Value (Level A): Aligning Visual Changes With Programmatic SemanticsPublished
87. 87Status Messages (SC 4.1.3, AA) — Delivering Search and Reset Outcomes Without Moving FocusPublished

## Connecting to a service

88. 88Connecting Accessibility Evaluations to Agents and ServicesPublished

What you will learn

1. Not Every Faint Border Is a Failure
2. Scope of the Criterion and Boundaries with Adjacent Criteria
3. Why Contrast Judgments Diverge
4. Actual Scene Comparison and Remediation Options
5. Dedicated Non-text Contrast Practice Lab
6. Current Observation Results and Verification Limits
7. Three-Step Inspection Flow and 8 Static Checklist Items
8. Previous/Next Chapters and References
Evaluation prompt

## Not Every Faint Border Is a Failure

Spotting a faint gray border or a light icon on a screen does not immediately mean an accessibility failure. When applying WCAG 2.2 Success Criterion 1.4.11 Non-text Contrast (AA), the first question to ask is not "Is the contrast at least 3:1?" but **"Is this visual indicator actually required to identify a component or its state?"**

For example, if visible text and a distinct background color already make a button clearly recognizable, a faint outer border around it may be secondary decoration. Conversely, if a white input field sits on a white page and the border is the only cue separating the input area, that border becomes visual information required for users to identify the interactive region. The same applies to the arrow of an icon-only button, or a tab underline that is the sole indicator of selection when font weight and background remain unchanged.

This chapter examines the normative requirements and boundaries of 1.4.11 through three concrete units: an input field boundary, an icon-only button arrow, and a selected tab underline.

A structured flow that determines required information, visual alternative routes, exclusions/exceptions, and the actual adjacent-color pair before calculating contrast.

The requirements diagram above shows the four decision steps to complete before calculating contrast. First, specify what the indicator conveys: the existence, function, or state of a component, or the meaning of a graphic. Second, check whether a visual alternative route—such as visible text or a distinct background fill—sufficiently conveys the same information. Third, determine whether an exclusion or exception applies, such as an inactive state, unmodified browser default appearance, or an essential graphical presentation. Fourth, only for indicators confirmed to be in scope, compare the actual adjacent color against the unrounded 3:1 contrast threshold.

---

## Scope of the Criterion and Boundaries with Adjacent Criteria

The normative specification requires a minimum 3:1 luminance contrast against adjacent colors for two broad categories of non-text visual information: first, visual information required to identify user interface components and states; second, parts of graphical objects required to understand the content. Intent explanations and example figures in the official Understanding document are non-normative guidance for interpreting the specification, so recommendations from specific examples should not be expanded into blanket mandates for every screen.

Exclusions and exceptions stated in the specification must be verified strictly against factual evidence.

- **Inactive components**: Components in a disabled (inactive) state that cannot currently be operated are excluded from the contrast requirement.
- **Unmodified user agent appearance**: If the browser's default appearance has not been modified by the author via CSS or other means, it is excluded. However, being a native HTML element does not grant an exemption on its own; if the author explicitly sets a border or background, it is in scope.
- **Decorative graphics**: Purely decorative graphics that are not required to convey information or function are out of scope.
- **Essential presentation of graphics**: An exception is granted only when increasing contrast would fundamentally alter the intended meaning and no suitable alternative presentation is possible (e.g., photographs, flags, or true color swatches). Author design preference or arbitrary low-contrast choices do not qualify as essential.

In addition, 1.4.11 must be clearly distinguished from adjacent WCAG criteria.

| Adjacent Criterion | Area Covered | Boundary with 1.4.11 |
| --- | --- | --- |
| **1.4.3 / 1.4.6 Text Contrast** | Text representing natural language | Regular text contrast is evaluated under 1.4.3 (AA) and 1.4.6 (AAA). However, characters used as symbols—such as a close symbol (×) or directional arrows—may be reviewed under 1.4.11 for their non-text meaning. |
| **1.4.1 Use of Color** | Prohibits conveying information by color alone | 1.4.1 checks whether a non-color cue (shape, underline, text, etc.) exists for users with color vision deficiency. 1.4.11 checks whether the indicator itself has at least 3:1 luminance contrast against its adjacent background. |
| **2.4.7 / 2.4.11 / 2.4.13 Focus Criteria** | Focus visibility, obscuring, and appearance | Adjacent-color contrast of a focus indicator intersects with 1.4.11, but whether focus is actually visible, unobscured, and sufficient in thickness and area are separate criteria. Focus criteria cannot be judged solely from a selected underline on an initial screen. |
| **Accessible Name & State (ARIA)** | Programmatic information for assistive technologies | `aria-label` or `aria-selected="true"` delivers information to screen readers and similar tools; it does not replace visual indicators required by sighted users. |

---

## Why Contrast Judgments Diverge

In practice, there are three main reasons why 1.4.11 evaluations diverge.

First is **confusing state-to-state comparison with adjacent-color comparison**. 1.4.11 does not require 3:1 contrast between a "before-selection color" and an "after-selection color" that do not sit side by side. The comparison pair is always **the required visual indicator and the adjacent color it actually touches**. For example, if an underline beneath a selected tab indicates state, the pair to compare is the underline color and the background color behind the underline. Compare against the interior background if the indicator sits inside, or the exterior background if it sits outside, and never assume white when the adjacent background is unconfirmed.

Second is **rounding**. Contrast computed using the sRGB relative luminance formula must be compared against 3 using the unrounded raw value. For example, `2.99:1` or `2.999:1` may appear as `3.0:1` when rounded for display, but under normative judgment it is below 3 and fails. Furthermore, to avoid distorting authored colors by sampling anti-aliased edge pixels from a screenshot, verify the browser's computed styles or the actual applied colors and compositing conditions in the markup and stylesheets.

Third is **distinguishing visible alternative routes from programmatic information**. If visible text next to an icon explains its function, or if values are clearly labeled on every chart slice, the necessity of a low-contrast graphical part may change. Conversely, even if a `<label>` sits above an input field, if both the input interior and the surrounding page are white and the border is the only element delineating the input region, the label explains the input's purpose but does not replace the boundary of the input area. Likewise, `aria-label="다음 단계"` (meaning: "Next step") or `aria-selected="true"` is not a visual alternative route.

---

## Actual Scene Comparison and Remediation Options

Two variants (`base` and `a`) of a local educational page share the same HTML structure and white background (`#ffffff`), differing only in the colors assigned to three required visual indicators. All three indicators use author CSS (`appearance: none`, explicitly set `border`, `stroke`, and `background`), so they do not qualify for the unmodified user agent appearance exception, and the input field is active (`disabled=false`).

Alternating unit-by-unit comparison of source, DOM, and six screen captures from 1440×693 initial state. All three indicators use author CSS against an adjacent white (#ffffff) background. (1/2) The six original filenames end in .png. The files contain JPEG data.

Alternating unit-by-unit comparison of source, DOM, and six screen captures from 1440×693 initial state. All three indicators use author CSS against an adjacent white (#ffffff) background. (2/2)

The storyboard above alternates between the `base` and `a` variants across 6 screens for the three evaluation units. The contrast basis and structural differences for each unit are as follows:

- **Input field boundary (`base-input` vs `a-input`)**: Both the input interior and the outer page are white (`#ffffff`), and the `3px` border is the sole indicator separating the input area. The `#555555` border in the `base` variant has an unrounded contrast of `7.455177810447525:1` against white (at least 3:1), whereas the `#aaaaaa` border in the `a` variant has `2.3231230535045992:1` (below 3:1).
- **Icon-only button (`base-icon` vs `a-icon`)**: The button has no visible text, and the SVG arrow is the required indicator identifying the "Next step" function. Although the button has `aria-label="다음 단계"` (meaning: "Next step"), it is not a visual alternative route. The `#555555` arrow in `base` passes, while the `#aaaaaa` arrow in `a` fails.
- **Selected tab underline (`base-state` vs `a-state`)**: Both the `'강의'` ("Lecture") and `'실습'` ("Practice") tabs share the same font weight (`400`) and white background, making the `4px` underline beneath the `'강의'` tab the sole visual indicator of selection. Having `aria-selected="true"` does not replace the visual indicator. The `#555555` underline in `base` passes, while the `#aaaaaa` underline in `a` fails.

Meanwhile, the `1px solid #ccc` outer border of the `<section>` wrapping each area is a decorative divider and is not included among the three designated evaluation units.

**Remediation options** fall into two main approaches. First, darken the color of the required indicator so that it achieves at least 3:1 contrast against its adjacent background (e.g., `#555555` or darker on a white background). Second, add a visible alternative route that sufficiently conveys the same information—for example, placing visible text such as "Next step" alongside the icon button, or adding a sufficiently contrasting background fill, border, or explicit state text to the selected tab. Even after adding text, however, recheck whether any element still requires visual delineation, such as the boundary of an input area.

---

## Dedicated Non-text Contrast Practice Lab

The localized static practice pages linked below form a separate current lab implementation, distinct from the historical local static fixtures (`base.html`, `a.html`, and the six initial-state captures) examined under frozen prompt v0.1.0 earlier in this chapter. Those frozen historical fixtures, captures, thresholds, observation records, and prompts remain unchanged. Whereas the historical fixture paired an author-styled input border with an icon-only `<button>` and a static ARIA `tablist`/`tab` underline, the current practice lab provides interactive native controls—an author-styled text input, a native `<details>`/`<summary>` disclosure, and a native radio group—alongside a separate informational graphic page (`graphic.html`), with no actual form submission or data storage.

Under WCAG 2.2 Success Criterion 1.4.11, each required non-text indicator is compared against the adjacent white background (`#ffffff`) it physically touches: the `3px` input border against both the white input interior and surrounding white section, the disclosure's SVG arrow icon against white, the selected radio underline against the white surface beneath it, and the diagram connector paths against their white background. For reader display, `#555555` against `#ffffff` is `7.46:1` and `#aaaaaa` against `#ffffff` is `2.32:1`. Normative pass/fail evaluation applies the unrounded `3:1` cutoff to the raw sRGB relative luminance ratio, so a value such as `2.99:1` still fails even if rounded display might show `3.0:1`. Accordingly, `base.html` exceeds the unrounded `3:1` cutoff (`7.46:1`) across all three required cues, whereas `a.html` is an intentional failure (`2.32:1`) for the required cues in the given states while keeping native control operation intact.

- **Authored `3px` input border**: Delineates the white input region against the adjacent white (`#ffffff`) surface using `#555555` (`7.46:1`) in `base.html` and `#aaaaaa` (`2.32:1`) in `a.html`; accepts local typing with no form submission or data storage.
- **Native `<details>`/`<summary>` disclosure (SVG arrow icon)**: Initially closed; displays the SVG arrow against white (`#ffffff`) in `#555555` (`7.46:1`) in `base.html` and `#aaaaaa` (`2.32:1`) in `a.html`; opens and closes with `Enter` or `Space` (or pointer activation).
- **Native radio group (selection underline)**: First choice selected initially; text labels use identical styling in both selected and unselected states so the underline against adjacent white (`#ffffff`) conveys selection (`#555555`, `7.46:1` in `base.html`; `#aaaaaa`, `2.32:1` in `a.html`); press `Tab` to reach the radio group and use Arrow keys to move both the checked choice and the underline.
- **Keyboard focus indicator**: A strong keyboard focus indicator is provided independently of the default-state non-text contrast comparison and does not replace or alter the default-state assessment of the input border, disclosure icon, or selection underline.
- **Informational graphic (`graphic.html`)**: Compares necessary dark (`#555555`, `7.46:1`) and faint (`#aaaaaa`, `2.32:1`) connector paths against adjacent white (`#ffffff`); for the faint version, opening a native disclosure reveals an equivalent text description of the exact route.

The faint connector and disclosure text in `graphic.html` illustrate the information-required condition (whether a graphical part is necessary to understand the content when an equivalent text description is made visible) and do not demonstrate the essential-presentation exception. Normative SC 1.4.11 exclusions and exceptions—inactive (disabled) components, unmodified user agent default appearance, and essential graphical presentation (such as photographs, flags, or true color swatches where altering contrast changes meaning)—remain separate specification boundaries and are not reproduced in this lab.

The dark diagram already shows the same route when the text under the faint diagram is closed. The line ratio describes that individual cue. A page judgment also considers equivalent information available to the reader.

Open each example using the links below. Compare the initial state before typing or moving keyboard focus.

- Base contrast lab (base.html)
- Low-contrast failure lab (a.html)
- Informational graphic lab (graphic.html)

---

## Current Observation Results and Verification Limits

Using a fixed evaluation prompt (prompt version `0.1.0`), both actual-material evaluations and hypothetical scenario rule checks were executed in 3 independent fresh sessions each. In the actual-material evaluation, the full HTML and CSS source, initial DOM records, unrounded sRGB contrast calculation records, and all six actual screen captures provided by the collector were reviewed.

### WCAG 2.2 1.4.11 Actual-Material and Rule-Verification Observation Report (Prompt v0.1.0)

**base variant pass (3/3 runs) · a variant fail (3/3 runs) — Limited to the 3 designated initial-screen units** · Across 3 independent fresh sessions, we evaluated the 3 required initial-screen units (input field border, icon-only button arrow, selected tab underline) of two local variants (base, a) using full HTML/CSS source, initial DOM records, unrounded sRGB calculation records, and six actual screen captures. The base variant consistently passed in all 3 runs and the a variant consistently failed in all 3 runs; 3 repeated runs of 9 hypothetical and error cases also matched 27/27.

- base variant (http://127.0.0.1:8888/base.html): The active input's 3px border, the icon-only Next step button's SVG arrow, and the selected '강의' ("Lecture") tab's 4px underline all use author-specified #555555 against adjacent white (#ffffff) with an unrounded contrast of 7.455177810447525:1 (at least 3:1), recording completed/pass in all 3 independent runs.
- a variant (http://127.0.0.1:8888/a.html): The same three required indicators use author-specified #aaaaaa against adjacent white (#ffffff) with an unrounded contrast of 2.3231230535045992:1 (below 3:1); because no sufficient visual alternative route exists in the source, DOM, or actual screens and aria-label/aria-selected do not replace visual indicators, all 3 independent runs recorded completed/fail.
- Scenario rule verification (C01~C09 × 3 runs): Required boundary pass (C01), 2.99:1 fail (C02), inactive exclusion (C03), unmodified UA appearance exclusion (C04), unconfirmed graphic purpose/adjacent color inconclusive (C05), required chart without alternative pass (C06), pure decoration exclusion (C07), unconfirmed adjacent background inconclusive (C08), and missing assessment mode error handling (C09) matched 27/27 across all 3 runs.
- Direct observation distinction upheld: Across all 6 actual-material evaluations and all 27 scenario evaluations, all 7 evaluator direct\_observation flags (browser, assistive\_technology, keyboard, pointer, audio, video, player) were accurately recorded as false.

Decisions are limited to the initial screens and the 3 designated required units of the two local variants, and do not certify full-page or site-wide WCAG AA conformance. Keyboard navigation, tab switching behavior, other states such as focus or hover, actual assistive technology (screen reader) output, and real-world identification success by low-vision users were not tested. The 27/27 scenario match reflects rule-execution consistency of the fixed Korean prompt, and each 9-case batch shared session context.

In the scenario rule verification, 8 hypothetical cases (C01~C08) and 1 missing-mode error case (C09) were run in batches of 9 per session across 3 repeated runs, matching the reference decisions on all 27 cases (27/27). This figure measures rule-execution consistency of the fixed Korean prompt; it does not represent translation accuracy, overall WCAG evaluation accuracy, or real-world user identification success rates. In addition, the 9 cases within each batch share session context and must not be interpreted as fully isolated per-case experiments.

When recording your own evaluation in your environment, clearly separate actions you directly performed as the evaluator from evidence provided by another collector. The worksheet below illustrates a 4-step structure for recording everything from scope setup and direct observation flags to unit-level analysis and final judgment.

In field evaluations, record according to actions actually performed by the evaluator. In this case analyzing only provided materials, all 7 direct observation flags are false.

In a typical field evaluation, if the evaluator directly opens a browser or operates a keyboard or assistive technology, those items are recorded as `true`. By contrast, in cases like this chapter's actual-material evaluation—where only collector-provided source, DOM, images, and calculation records were analyzed—all 7 evaluator direct-observation flags (browser, assistive technology, keyboard, pointer, audio, video, player) are recorded as `false`. Even if the collected records include browser captures, that does not turn them into direct operation by the evaluator.

---

## Three-Step Inspection Flow and 8 Static Checklist Items

Non-text contrast evaluation proceeds in three stages: confirming necessity, checking adjacent-color contrast, and issuing a scoped decision. The timeline below summarizes the records that must be captured at each stage.

A fixed inspection sequence progressing from necessity determination to adjacent-color contrast calculation and scoped decision recording.

The 8 items below form a static checklist for verifying decision conditions that are easy to miss in practice. Checking an item **records that the inspection step was performed**; completing the checklist does not automatically grant a WCAG 1.4.11 pass.

- **1. Lock target, state, and evidence provenance**: Recorded the target URL, variant, initial state, viewport (e.g., 1440×693), and material versions, while distinguishing whether source, DOM, calculation records, and actual images were provided.
- **2. Identify required visual information by unit**: Specified whether each element conveys component existence, function, current state, or graphic meaning, without blanket-including every border or decorative line.
- **3. Verify existence and sufficiency of visual alternative routes**: Checked alternative routes actually present in the evidence (visible text, background fill, shape, equivalent description) and did not treat `aria-label` or `aria-selected` as visual alternatives.
- **4. Verify factual conditions for exclusions and exceptions**: Checked inactive state, unmodified user agent default appearance vs. author CSS modifications, and objective evidence for essential graphical presentation.
- **5. Identify the actual adjacent color to compare**: Verified the interior or exterior background the indicator actually touches along with opacity and compositing conditions, without assuming an unknown background is white or comparing colors across non-adjacent states.
- **6. Compare against the threshold using unrounded contrast**: Compared the unrounded sRGB relative luminance ratio against 3, distinguishing calculation provenance (self-calculated vs. provided record) and anti-aliasing.
- **7. Link necessity, comparison pair, and evidence per unit**: Separated units with distinct roles (input boundary, icon arrow, selected underline) and linked each unit's necessity, alternative routes, adjacent color, and calculation basis.
- **8. Audit decision scope and execution records**: Performed a final check on inspected scope, uninspected states (focus, hover, keyboard, assistive technology), evaluator direct-observation flags, and the independence of execution status and decision.

---

## Previous/Next Chapters and References

### Series Navigation

- Previous chapter: WCAG 2.2 1.4.10 Reflow (AA) — Status: Pending public review approval
- Next chapter: WCAG 2.2 1.4.12 Text Spacing (AA) — Status: In preparation
