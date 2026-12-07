# WCAG 2.2 Success Criterion 2.4.13 Focus Appearance (AAA): Verifying Keyboard Focus Effectiveness Through Area and State-Change Contrast — Web accessibility

CHAPTER 56 / WCAG 2.4.13

# WCAG 2.2 Success Criterion 2.4.13 Focus Appearance (AAA): Verifying Keyboard Focus Effectiveness Through Area and State-Change Contrast

The mere fact that a keyboard focus indicator is visible on screen is not enough. This guide details how to jointly calculate the minimum area (equivalent to a 2 CSS px thick perimeter) and same-pixel state-change contrast (at least 3:1) required by WCAG 2.2 Success Criterion 2.4.13 Focus Appearance (AAA), the boundaries of the two user agent exceptions, and an analysis of supplied records comparing 5px and 1px outline examples.

First published
:   2026-11-24

Last updated
:   2026-11-24

 All chapters

SERIES 01

Web accessibility

WCAG 2.4.13LEVEL AAA2026-11-24

All chaptersCurrent chapter 56/88⌄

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

1. Why can a visible focus indicator still fall short?
2. Core Requirements of the Criterion and Boundaries with Adjacent Criteria and Exceptions
3. Why Discrepancies Arise in Baseline Area and State-Change Contrast
4. Actual Scene and Alternative Comparison: 5px Outline (base) vs. 1px Outline (a)
5. Evaluation Workflow and Practice: Try It Yourself
6. Current Observation Results and Verification Scope Limits
7. Static 8-Item Checklist
8. Previous/Next Articles and References
Evaluation prompt

## Why can a visible focus indicator still fall short?

When a thin blue line appears as you move through buttons or links with the keyboard `Tab` key, many practitioners assume the focus indicator is working properly. If focus is visually present, it can indeed pass basic visibility requirements. However, for low-vision users or in environments with high cognitive load, a thin 1px line or a subtle color shift against the background easily blends into the screen.

WCAG 2.2 **2.4.13 Focus Appearance (AAA)** addresses this quantitatively. Going beyond whether focus is merely "visible," it verifies both whether the keyboard focus indicator occupies **sufficient area** and whether the **color change before and after focus is distinct**. The official Understanding document explains that a focus indicator with clear size and contrast helps keyboard users track their current location. However, that explanation is non-normative guidance illustrating the criterion's intent and does not replace actual cognitive testing results for a specific product or user.

---

## Core Requirements of the Criterion and Boundaries with Adjacent Criteria and Exceptions

When a keyboard focus indicator is visible, 2.4.13 requires the following two conditions to be met together in the **same area**:

1. **Minimum area condition**: The area of the focus indicator that meets the contrast condition must be **at least as large as the area of a 2 CSS px thick perimeter** of the unfocused component (or sub-component).
2. **State-change contrast condition**: At the **same pixel positions** occupied by the focus indicator, the luminance contrast between the unfocused color and the focused color must be **at least 3:1**.

The most commonly missed principle here is that **area and contrast cannot be evaluated separately**. Even if the overall indicator is large, it fails if the summed area of only the portions meeting at least 3:1 contrast falls short of the baseline area. Conversely, a literal 2px outer `outline` is not the only valid solution. An inner indicator, a multi-part indicator, or a full background color change of the component can also meet the criterion as long as it achieves sufficient area and at least 3:1 state-change contrast.

Explanatory diagram. Summarizes the distinction between normative requirements and non-normative guidance in WCAG 2.2 2.4.13 (AAA) using a 360×48 CSS px rectangular example (assuming no clipping or overlap).

### Clear Distinction from Adjacent Success Criteria

Focus-related criteria serve different roles, so the outcome of one criterion must not be automatically transferred to another.

| Success Criterion | Level | Primary Check Target | Difference from 2.4.13 |
| --- | --- | --- | --- |
| **2.4.7 Focus Visible** | AA | Whether a keyboard focus indicator is visually present | Checks existence only; does not require area or contrast values |
| **1.4.11 Non-text Contrast** | AA | Contrast between the indicator and **adjacent colors** in the focused state (at least 3:1) | Compares adjacent colors within the same state, not the change between unfocused and focused states |
| **2.4.11 / 2.4.12 Focus Not Obscured** | AA / AAA | Whether the focused component is hidden by other content | Addresses obscuration, not indicator area or contrast |
| **2.4.13 Focus Appearance** | AAA | **Same-pixel contrast before and after focus (at least 3:1)** and **minimum area** of that region | Verifies area and state-change contrast simultaneously in the same region |

### Two User Agent (Browser) Exceptions

2.4.13 includes two independent exceptions. If either is established with evidence, the exception applies.

- **First exception (cannot be modified)**: The focus indicator is determined by the user agent and cannot be adjusted by the author. It must be verified that style control is actually impossible for that technology and component; this is not a blanket rule that automatically applies to all native controls.
- **Second exception (neither indicator nor background modified)**: The author has not modified **either** the focus indicator **or** the background color behind it. Even if the browser's default indicator is left untouched, this exception does not apply if the author changed the page background or internal component background behind the indicator. The official Understanding document notes that in a context where the default background is assumed to be white, explicitly setting the `body` background to `#FFFFFF` alone does not immediately void the second exception; however, this must not be generalized into a rule permitting other background color modifications.

Furthermore, user agent exceptions are strictly **evaluation exceptions**. Because the visibility of default focus indicators varies widely across browsers and operating systems, qualifying for an exception does not guarantee good visibility for all users.

---

## Why Discrepancies Arise in Baseline Area and State-Change Contrast

In actual evaluations, misjudgments occur most often in three areas: **setting the baseline boundary**, **interpreting units**, and **choosing the contrast comparison axis**.

### 1. Baseline Boundary, the 4w + 4h Formula, and CSS px

The boundary used to calculate the baseline area includes the visual content, border, and intrinsic background of the **unfocused** component. By contrast, outer shadows (`box-shadow`) or glows extending outside the component are excluded from the baseline boundary. For a rectangular component with width $w$ and height $h$, the baseline area equivalent to a 2 CSS px thick perimeter is:

$$\text{Baseline Area} = 4w + 4h \text{ (CSS px}^2\text{)}$$

Crucially, this formula calculates the **minimum baseline area**, not the actual area of an outline. The actual outline area must be calculated separately based on whether the outline sits outside or inside, the `outline-offset` distance, whether corners are rounded, and whether it is clipped or overlapped by other elements. In addition, all calculations are in **CSS px**. Having a `devicePixelRatio` of 2 on a high-resolution display does not mean you multiply the baseline length or area by two or four.

### 2. Same-Pixel State-Change Contrast and Counting Only Effective Area

1.4.11 Non-text Contrast compares the indicator against adjacent colors within a **single focused screen**. By contrast, 2.4.13 compares the **pixel color when unfocused** against the **pixel color at the exact same coordinates when focused**. Therefore, even if the focused indicator exceeds 3:1 contrast against its adjacent background, it does not count as effective area under 2.4.13 if a similarly colored border or background already existed at that same position before focus, resulting in less than 3:1 state-change contrast.

The same principle applies to gradients, two-color indicators, or indicators placed over complex backgrounds. You sum the area of only the portions of the indicator that achieve at least 3:1 state-change contrast. Conversely, even if part of the indicator has less than 3:1 contrast, the condition is still met if the remaining portions meeting at least 3:1 contrast alone equal or exceed the baseline area.

Under normative Note 3, contrast calculations may be performed using **colors defined in the technology** (such as CSS), and pixels slightly altered by browser anti-aliasing or resolution enhancement may be ignored. In fact, sampling colors with an eyedropper from compressed JPEG screenshots can yield inaccurate values due to compression loss, so it is safer to rely on technology-defined colors and clearly state the calculation source.

---

## Actual Scene and Alternative Comparison: 5px Outline (base) vs. 1px Outline (a)

To verify the concepts with concrete numbers, let us compare the supplied records from two custom-built local static educational fixtures (`base.html` and `a.html`). These fixtures are not a live production service; they are two static button pages built in a local environment (`127.0.0.1:8953`) to demonstrate the area difference under 2.4.13.

### Shared Geometric Conditions and Technology-Defined Colors

According to the supplied DOM records and CSS geometric analysis data (`fixture-origin.json`, `current-page-inventory.json`, `css-geometric-analysis.json`), the shared conditions of both variants are as follows:

- **Component dimensions**: Border-radius 0, no shadow, border box **360 × 48 CSS px**
- **Baseline area**: $4 \times 360 + 4 \times 48 = 1440 + 192 = 1632 \text{ CSS px}^2$
- **Indicator position**: Outside the component, `outline-offset: 4px`
- **Unfocused color at that position**: Body and section background `#fafaf8` (`rgb(250, 250, 248)`)
- **Focused indicator color**: Author-specified `:focus-visible` outline `#005fcc` (`rgb(0, 95, 204)`)
- **State-change contrast**: **Approximately 5.73:1** based on supplied CSS color analysis (`5.72687099611219:1`)

Because the author explicitly specified both the `:focus-visible` outline and the page background in both variants, neither user agent exception applies. Both variants also comfortably exceed 3:1 state-change contrast at approximately 5.73:1. The decisive difference is **outline thickness and the resulting effective area**.

| Variant | Outline Style | Analytical Area Calculation (CSS px²) | vs. Baseline Area (1632) | Verdict Summary |
| --- | --- | --- | --- | --- |
| **Base variant (`base`)** | `5px solid #005fcc`, `offset 4px` | $(360+8+10)\times(48+8+10) - (360+8)\times(48+8) = 24948 - 20608 = \mathbf{4340}$ | $4340 \ge 1632$ (Met) | Meets both contrast (~5.73:1) and area |
| **Comparison variant (`a`)** | `1px solid #005fcc`, `offset 4px` | $(360+8+2)\times(48+8+2) - (360+8)\times(48+8) = 21460 - 20608 = \mathbf{852}$ | $852 < 1632$ (Insufficient) | Contrast is sufficient, but fails due to insufficient effective area |

One distinction is essential here: **the comparison variant (`a`) did not fail due to insufficient contrast or missing focus visibility.** In the operational records, both variants properly recorded `focused: true` and `focusVisible: true` on the target button after `Tab` navigation, and both have the exact same color contrast of approximately 5.73:1. Variant `a` fails solely because its effective area is 852 CSS px², barely half of the 1632 CSS px² baseline. Diagnosing variant `a` as a "contrast failure" would lead to a misguided fix that only changes the color. This calculation holds under the supplied data's premises—rectangular shape, uniform background, and no clipping or overlap—and is not a direct pixel count from captured images.

Storyboard linking operational records and 6 derived PNGs from the supplied local fixtures (127.0.0.1:8953, Chrome 1440×693 CSS px, DPR 2, 2026-11-23 UTC). Numeric aliases (2, 14, 23.5, 9.5, 18, 29) are not playback times, and contrast (~5.73:1) and area are based on technology-defined CSS analysis values. (1/2)

Storyboard linking operational records and 6 derived PNGs from the supplied local fixtures (127.0.0.1:8953, Chrome 1440×693 CSS px, DPR 2, 2026-11-23 UTC). Numeric aliases (2, 14, 23.5, 9.5, 18, 29) are not playback times, and contrast (~5.73:1) and area are based on technology-defined CSS analysis values. (2/2)

The six scenes above show how the initial state, first-button focus, and second-button focus transition in both variants. The numbers `2`, `14`, `23.5`, `9.5`, `18`, and `29` attached to the filenames are visual aliases only, not playback timestamps or elapsed seconds.

---

## Evaluation Workflow and Practice: Try It Yourself

To inspect 2.4.13 systematically in a real project, following a three-stage workflow—securing the baseline, calculating effective area, and recording the decision and scope—is effective.

Practical inspection procedure executed in order, from securing the unfocused baseline to calculating effective area and recording the verdict and scope.

Organizing the figures and evidence gathered at each stage into the four-step worksheet structure below allows another reviewer to transparently trace "what was calculated under which premises" and "what was not checked."

Four-step worksheet designed to record review evidence and unverified limits without omission so another reviewer can independently re-verify the arithmetic and verdict.

### Common Accessibility Practice Page

The practice area below links to the **Common Accessibility Practice Page** so readers can move focus with the `Tab` key directly in their browser and experience focus indicator thickness, offset, and background contrast firsthand. Because this is not the same implementation as the local static two-button fixtures (`base.html`, `a.html`) analyzed above, please inspect the practice page's styles and behavior as a separate target.

Open Common Accessibility Practice Page in a new window

---

## Current Observation Results and Verification Scope Limits

The supplied materials fall into three layers. First are the source HTML, DOM/computed style records, and CSS geometric/contrast analysis values of the local two-button fixtures. Second are the results of three repeated reviews of those supplied records (`actual_supplied_record_reviews`). Third are the results of cross-checking nine tests comprising eight hypothetical cases and one missing-mode protocol check covering diverse boundary conditions (sufficient area, insufficient area, insufficient contrast, adjacent-only contrast, fill change, partial contrast, user agent exception, missing data, and mode error) across three sessions (`scenario_counts`, 27 out of 27 matches).

### WCAG 2.4.13 Supplied Record Review and Scenario Verification Summary

**Based on local fixture records: base pass / a fail** · Across three repeated reviews of the supplied local static two-button fixtures (base.html, a.html)—including source HTML, DOM/style records, CSS geometric/contrast analysis values, and 6 derived PNGs—the base variant was consistently judged pass in all 3 reviews, and the a variant was consistently judged fail in all 3 reviews. Both variants have sufficient state-change contrast of approximately 5.73:1 based on technology-defined colors (#005fcc vs. #fafaf8), but against the 1632 CSS px² baseline area, the effective area diverges: 4340 CSS px² for base versus 852 CSS px² for a. In a separate cross-check of 9 tests comprising eight hypothetical cases and one missing-mode protocol check across 3 sessions (27 runs total), all 27 runs matched the reference answers.

- Shared geometry and contrast: Both variants use 360×48 CSS px rectangular buttons (border-radius 0, no shadow) with a baseline area of 4×360+4×48=1632 CSS px² and a technology-defined state-change contrast of 5.72687099611219:1.
- base variant (pass in all 3 reviews): The 5px solid outline at a 4px outer offset has an area of 4340 CSS px², which is at least the 1632 CSS px² baseline area, and the same region meets at least 3:1 contrast.
- a variant (fail in all 3 reviews): The 1px solid outline at a 4px outer offset has sufficient state-change contrast (~5.73:1), but its effective area is only 852 CSS px², falling short of the 1632 CSS px² baseline area. The cause of failure is insufficient area, not insufficient contrast.
- Exceptions ruled out: In both variants, the author explicitly specified the :focus-visible outline and the page background (#fafaf8), so neither user agent exception applies.
- Scenario decision consistency: 27/27 matches were confirmed across 9 scenarios (C01–C09) × 3 sessions = 27 runs. This is an indicator of evaluation-rule adherence and decision reproducibility, not human visual perception accuracy.

Results are limited to two static buttons each and 6 supplied states in the recorded Chrome environment (1440×693 CSS px, devicePixelRatio 2, exact version unconfirmed). Tab navigation and DOM/accessibility tree collection are evidence supplied by the record author; direct browser, keyboard, or assistive technology operation by the evaluator, audio listening, video playback, button activation, other viewport widths/zoom states, user research, and site-wide conformance evaluation were not performed.

When interpreting these results, keep the following limits clearly separated:

- **Direct observation vs. indirect evidence**: `Tab` navigation, DOM state capture, and accessibility tree snapshots are indirect evidence collected and supplied by the record author in a Chrome environment (`1440 × 693 CSS px`, `devicePixelRatio: 2`, exact version unconfirmed). In the actual record reviews, the evaluator only cross-checked the attached derived PNG pixels against the supplied records and did not directly operate a browser or keyboard or listen to screen reader audio.
- **Accessibility tree is not spoken audio output**: Even though button names and focused elements are recorded in the snapshots, this is not a record of actual screen reader speech.
- **Meaning of the scenario match rate**: The 27/27 scenario match rate measures decision consistency between the evaluation criteria and the reference answers, not human focus-perception accuracy or usability.
- **Unchecked scope**: Button activation behavior, assistive technology operation, user research, other viewport widths and zoom states, and site-wide conformance were not included in this review.

---

## Static 8-Item Checklist

The 8 items below form a **static checklist** of verification steps that are easy to overlook during a 2.4.13 review. Checking off an item **records that the verification step was performed**; it does not by itself signify a Pass verdict for the success criterion.

- **1. Verify inputs, mode, and sources**: Recorded the sources of the target's source code, DOM, images, and analysis values, the evaluation mode (`actual` or `scenario`), and the browser/viewport environment without omission.
- **2. Match evaluation units and focus states**: Identified keyboard-operable components (or sub-components) and verified that the initial state and focused state correspond to the same target.
- **3. Confirm baseline boundary and CSS px units**: Defined the baseline boundary using the unfocused component's visual content, border, and intrinsic background, excluded outer shadows/glows and device pixel ratio, and calculated the baseline area in CSS px.
- **4. Calculate actual indicator area**: Calculated the actual indicator area separately from the baseline area formula, accounting for outline position, thickness, offset, corners, fill changes, clipping, and overlap.
- **5. Verify same-pixel state-change contrast**: Compared unfocused and focused colors at the same coordinates using technology-defined colors (or reliable evidence), recorded the contrast and calculation source, and did not substitute adjacent contrast or compressed-image color estimates.
- **6. Sum only effective portions at 3:1 or higher**: For partial contrast, gradients, or mixed backgrounds, summed only the regions with at least 3:1 state-change contrast and compared that sum against the baseline area.
- **7. Independently verify the two user agent exceptions**: Verified non-adjustability or the simultaneous non-modification of both the indicator and its actual background with evidence, without assuming an exception merely because a default indicator was kept.
- **8. State evidence sufficiency and limits**: Distinguished decisive deficiencies from missing data, and documented the attribution of direct observation vs. supplied records alongside unchecked items (assistive technology, other screen sizes, full site, etc.).

---

## Previous/Next Articles and References

- Previous article: WCAG 2.2 Success Criterion 2.4.12 Focus Not Obscured (Enhanced)
- Next article: WCAG 2.2 Success Criterion 2.5.1 Pointer Gestures
