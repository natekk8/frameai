# WCAG 2.1.4: Character Key Shortcuts | Accsible

1. Home
2. Knowledge base
3. WCAG Success Criteria
4. WCAG 2.1.4: Character Key Shortcuts

WCAG Success Criteria · Level A

# WCAG 2.1.4: Character Key Shortcuts

WCAG 2.1.4 requires that any keyboard shortcut implemented using only a single character key (letter, number, punctuation, or symbol) can be turned off, remapped, or activated only on focus — preventing accidental triggers that harm users who rely on speech input or have motor disabilities.

- Level A
- Wcag
- Wcag 2 2 a
- Operable
- Accessibility

On this page

- What This Rule Means
- Why It Matters
- Related Axe-core Rules
- How to Test
- How to Fix
- Common Mistakes
- Relation to Turkey's Accessibility Regulations

## What This Rule Means

WCAG 2.1.4 — Character Key Shortcuts is a Level A success criterion introduced in WCAG 2.1. It addresses a specific but serious accessibility hazard: when a web application assigns keyboard shortcuts that consist of a single printable character — a letter, number, punctuation mark, or symbol — without requiring a modifier key such as **Ctrl**, **Alt**, **Meta**, or **Shift** alongside it.

The criterion states that if a keyboard shortcut is implemented in content using only a single character key, at least one of the following must be true:

- **Turn off:** A mechanism is available to allow the user to turn the shortcut off entirely.
- **Remap:** A mechanism is available to allow the user to remap the shortcut to use one or more non-printable modifier keys (such as Ctrl or Alt).
- **Active only on focus:** The keyboard shortcut for a user interface component is only active when that component has focus.

A *single character key shortcut* is one activated by pressing a single key that produces a printable character — for example, pressing **G** to open a gallery, pressing **/** to focus a search bar, or pressing **N** to compose a new message. These differ fundamentally from shortcuts like **Ctrl+S** or **Alt+F4**, which require a non-printable modifier and are therefore outside this criterion's scope.

A shortcut **passes** this criterion if the application either: (1) provides a settings or preferences page where single-key shortcuts can be disabled or changed to multi-key combinations; (2) remaps automatically to modifier-based shortcuts; or (3) only fires the shortcut when the triggering element itself has keyboard focus — meaning that pressing the key while focus is elsewhere does nothing.

A shortcut **fails** if a single-character keystroke fires a global action at any time regardless of which element has focus, and there is no way for the user to turn it off or change it. A common real-world example is a single-page application that fires a navigation action whenever the user presses a letter key, even while they are filling in a text field or dictating text.

The criterion includes one important **official exception**: it does not apply when the shortcut is only active while a specific component has focus. For example, a custom dropdown widget that listens for letter keys only when the dropdown itself is open and focused is acceptable, because focus containment limits the risk of accidental activation.

## Why It Matters

This criterion exists primarily to protect two groups of users, though its benefits extend further.

**Speech input users** are the most directly affected. People with motor disabilities often control their computers entirely through voice recognition software such as Dragon NaturallySpeaking (now Dragon Professional). When dictating text or issuing voice commands, these tools emit keystrokes that can inadvertently trigger single-character shortcuts on the active webpage. Imagine a user dictating a medical form and saying "next" — if the application listens for the letter **N** globally, it may navigate away from the form, destroying the user's work. According to the CDC, approximately 61 million adults in the United States live with a disability, and a significant proportion rely on alternative input methods including speech recognition.

**Motor-impaired users** who use switch access, sip-and-puff devices, or keyboard-only navigation are also at risk. These users may press keys inadvertently or roll through multiple keys while trying to reach a target. A single mispress that triggers an irreversible action — such as archiving an email, deleting a file, or submitting a form — can cause significant frustration and data loss.

**Cognitive disability users** may also be harmed. Users with attention deficit disorders or users who are unfamiliar with an interface may press keys experimentally to explore the page, unaware that single-character shortcuts are active. Unexpected navigations or state changes increase cognitive load and disorientation.

Consider this real-world scenario: a Turkish e-commerce platform implements single-key shortcuts for power users — pressing **C** to go to the shopping cart, pressing **F** to go to favorites. A speech-input user tries to dictate their shipping address into a form field. As they say "Caddesi" (the Turkish word for "street"), the speech software emits the letter **C** before focus fully enters the input, triggering navigation to the cart page. The partially entered address is lost. The user must start over, and if the experience repeats, they may abandon the site entirely.

Beyond accessibility, fixing this criterion improves overall usability. Providing a shortcut customization UI signals a mature, user-respecting product. It can also reduce support tickets from frustrated users who accidentally trigger shortcuts.
