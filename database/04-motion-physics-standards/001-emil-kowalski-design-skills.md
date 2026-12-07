# Emil Kowalski's Design Skills — AI Agent Skill by Emil Kowalski | AgenticSkills

Index live · v1.11.0 · DEC 6 2026

**201**  skills indexed**178**  MCP servers**9**  platforms tracked

[ ⌘K ]  search

™

SkillsMCP ServersWorkflowsToolsLearn

Search 201 skills...`⌘K`Submit a Skill

HomeDesign & UI/UXEmil Kowalski's Design Skills

# Emil Kowalski's Design Skills

S-rank

byEmil Kowalski·Design & UI/UX

The full collection behind `emil-design-eng` and `animate`: twelve skills that each target a different part of the design process. Includes an Apple design skill carrying the principles Apple applies in its own products, an animation-vocabulary skill that converts a vague motion description into terms a model can act on, plus skills for reviewing and improving existing animations, picking a UI library, and prototyping.

Claude CodeCodexCursorMulti Platform

61.4Kstars

Updated 7 days ago

3contributors

## Install This Skill

CLIManual

```
npx skills add emilkowalski/skills
```

```
# This entry is a collection — the repository holds several skills, not one
# SKILL.md. Installing it adds all of them. Use the CLI tab, or browse:
open https://github.com/emilkowalski/skills
```

Get new skills in your inbox. What we added, what we rejected, and why. See a past issue.

Email addressSubscribe

## Skill bundle — 12 sub-skills

upstream is a skill bundle

This catalog entry is a skill bundle that ships 12 individual SKILL.md files. Each one is listed below — click through to read the full markdown on GitHub.

[### animate-expo

Build animations in React Native and Expo, making the decisions in the order that determines whether they feel right — should it animate, which thread it runs on, which properties, spring or timing, how the gesture hands off, how it degrades. Writes the implementation with Reanimated, Gesture Handler, Expo Router and expo-haptics. Use when animating anything in an Expo app, adding gestures, sheets, screen transitions, press feedback or haptics, or fixing motion that stutters on device. For web animation use `animate`.

skills/animate-expo](https://github.com/emilkowalski/skills/blob/main/skills/animate-expo/SKILL.md)[### animate

Build an animation from scratch, making the decisions in the order that determines whether it feels right — should it animate at all, what purpose, which tool, which properties, which curve and duration, how it interrupts, how it exits. Writes the implementation. Use when asked to animate something, add motion, make a component feel alive, or build a transition. For critiquing existing motion use review-animations; for auditing a whole codebase use improve-animations.

skills/animate](https://github.com/emilkowalski/skills/blob/main/skills/animate/SKILL.md)[### animation-vocabulary

Reverse-lookup glossary that turns a vague description of a web animation or motion effect into its exact term ("the bouncy thing when a popover opens" → Pop in; "the iOS rubber-band scroll" → Rubber-banding). Use when the user asks "what's it called when…", or describes a motion effect without knowing its name and wants the right word to prompt an AI or designer with. For naming an effect, not designing or building one.

skills/animation-vocabulary](https://github.com/emilkowalski/skills/blob/main/skills/animation-vocabulary/SKILL.md)[### apple-design

Apple's approach to interface design and fluid, physical motion, translated for the web. Use when building or reviewing gesture-driven UI, spring animations, drag/swipe/sheet interactions, momentum and interruptible transitions, translucent materials and depth, typography (optical sizing, tracking, leading), reduced-motion, or the design foundations (feedback, spatial consistency, restraint) behind Apple-style interfaces.

skills/apple-design](https://github.com/emilkowalski/skills/blob/main/skills/apple-design/SKILL.md)[### ask-sonner

Guide to Sonner, the React toast library — install and wire up the Toaster, pick the right toast() call, promise and loading toasts, updating, dismissing and persisting toasts, styling, theming and icons, positioning and multiple toasters. Use when working with Sonner or troubleshooting it — toasts that don't appear, appear twice, lose their styles, ignore Tailwind classes, sit behind a modal, or don't follow dark mode.

skills/ask-sonner](https://github.com/emilkowalski/skills/blob/main/skills/ask-sonner/SKILL.md)[### emil-design-eng

This skill encodes Emil Kowalski's philosophy on UI polish, component design, animation decisions, and the invisible details that make software feel great.

skills/emil-design-eng](https://github.com/emilkowalski/skills/blob/main/skills/emil-design-eng/SKILL.md)[### find-animation-opportunities

Search a codebase or UI for places that don't animate but should, and reject everything that shouldn't. Read-only; it proposes motion with exact values, it does not implement it. Use when the user asks "what could be animated here?" or wants to "make this feel more alive". For fixing existing animations, use improve-animations or review-animations instead.

skills/find-animation-opportunities](https://github.com/emilkowalski/skills/blob/main/skills/find-animation-opportunities/SKILL.md)[### improve-animations

Survey a codebase's animation and motion code as a senior motion advisor, then produce a prioritized audit and self-contained implementation plans for other agents (or cheaper models) to execute. Read-only on source code — it plans improvements, it does not apply them. Use when the user asks to "improve the animations", "audit the motion", "make this app feel better", or wants a roadmap of animation fixes rather than a review of a single diff.

skills/improve-animations](https://github.com/emilkowalski/skills/blob/main/skills/improve-animations/SKILL.md)[### pick-ui-library

Pick the right library for a given frontend task from a curated, opinionated list — numbers, OTP inputs, charts, command menus, virtualization, drag and drop, toasts, state, styling, and more. Only runs when explicitly invoked; it does not trigger on its own.

skills/pick-ui-library](https://github.com/emilkowalski/skills/blob/main/skills/pick-ui-library/SKILL.md)[### prototype

Build multiple genuinely different versions of a UI piece you describe, rendered behind a visual picker so you can flip through them live and promote the one that feels right. Only runs when explicitly invoked; it does not trigger on its own.

skills/prototype](https://github.com/emilkowalski/skills/blob/main/skills/prototype/SKILL.md)[### review-animations

Reviews animation and motion code against a high craft bar derived from Emil Kowalski's design engineering philosophy. Default to flagging; approval is earned.

skills/review-animations](https://github.com/emilkowalski/skills/blob/main/skills/review-animations/SKILL.md)[### write-swift

How to write modern Swift well — modeling with value types, Swift 6 data-race safety and approachable concurrency (@concurrent, main-actor-by-default, actors, task groups), protocols and generics (some vs any), API design, performance and ARC, Swift Testing, macros, and the modern language features agents don't know about yet. Use when writing, reviewing, or migrating Swift, or when a concurrency error, a hang, a data race, a retain cycle, or a performance problem needs fixing.

skills/write-swift](https://github.com/emilkowalski/skills/blob/main/skills/write-swift/SKILL.md)

Indexed from emilkowalski/skills/tree/mainfetched Aug 27, 2026

Get new skills in your inbox. What we added, what we rejected, and why. See a past issue.

Email addressSubscribe
