# Medium

Accessibility

WCAG

Apca

UX Design

# APCA: The new color contrast standard for web accessibility

Ekaterina Leudarovich

Sep 18, 2025

--

Listen

APCA — what is it and why should you care?

Press enter or click to view image in full size

If you’ve been in design for a while, you’ve probably checked text readability using the standard WCAG Contrast Ratio.
 It’s a helpful guideline — but not always spot on.
 For instance, WCAG treats black text on white and white text on black as equally legible. In practice, though, our eyes don’t see it that way: white text on a dark background is usually harder to read.
**So, why APCA?**
APCA (Advanced Perceptual Contrast Algorithm) is a new way to measure contrast that’s closer to how people actually see.

It considers:

1 brightness of text and background

2 font size and weight

3 ambient light

The result: more practical, human-friendly contrast rules — not just numbers on paper.

**Why does it matter?**
Based on modern research into color perception, APCA considers brightness, saturation, text size, and viewing distance. This gives designers a more precise and flexible definition of contrast. APCA is already being introduced in WCAG 3.0. If you’re building design systems or interfaces for the future, it’s a tool worth exploring.
**What’s new with APCA?**
The biggest change is the new scoring system. Instead of ratios, scores now go up to around 100 — the higher the score, the higher the contrast.

Press enter or click to view image in full size

**How to read APCA scores**
**15 —** Absolute minimum for any non-text object that must remain distinguishable (with its smallest side no less than 5pt). Designers should treat anything below this level as invisible.
**30 —** Absolute minimum for any text not listed above. For example, this level is suitable for placeholder text or disabled element text.
**45 —** Minimum for larger and heavier text, such as headings. Recommended minimum values: 36pt/400 (Normal) and 24pt/700 (Bold).(Normal).
**60 —** Minimum for text that is not the main body. More suitable for short labels or captions. Minimum values: 24pt/400 (Normal) or 16pt/700 (Bold).
**75 —** Minimum for body text at 18pt / 400 (Normal) or larger. This value should be treated as the minimum for text where readability is important.
**90 —** Preferable for comfortable reading of body text, columns with body text size of no less than 14pt / weight 400 (Normal).

**Tools for checking contrast**

1. 🔗 Contrast tool
2. 🔗 Accessible palette
3. 🔗 Huetone
4. 🔗 APCA Contrast calculator

Figma plugins:
 1. Visual Contrast: Everything clearly with APCA

2. Contrast ◈ | WCAG + APCA

Press enter or click to view image in full size

Press enter or click to view image in full size

Press enter or click to view image in full size

**Further reading**
I can also confidently recommend some resources where you can explore this topic in more detail:

🔗
🔗 https://git.apcacontrast.com/documentation/APCAeasyIntro

**Conclusion**
APCA is more than just a replacement for the old contrast ratio — it’s a step toward designing with the way people actually see. While full adoption into accessibility laws may take time, the integration of APCA into WCAG 3.0 shows the direction the industry is moving. For designers, this means two things: first, adopting APCA now helps create more inclusive, readable, and future-proof interfaces; second, it positions you ahead of the curve when accessibility requirements inevitably evolve. In short, learning APCA today isn’t just about compliance — it’s about building better experiences for everyone tomorrow.
