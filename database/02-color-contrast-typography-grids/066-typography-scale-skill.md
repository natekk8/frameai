# Typography Scale Skill: Ratios, Sizes and Line Height | UiChemy

HomeDesign SkillsTypography Scale Skill: Sizes, Ratios and MeasureAgent skill

# Typography Scale Skill: Sizes, Ratios and Measure

The typography-scale skill has an AI agent build a type scale from a ratio such as 1.25, with sizes from 12 to 64px, weights, line heights and measure.

Install

```
/plugin marketplace add Owl-Listener/designer-skills
```

View on GitHub

- **2.8K**GitHub stars
- **MIT**License
- **Sep 5, 2026**Last push
- **Owl-Listener/designer-skills**Repository

Stars, license and last push from GitHub. Install count as reported by the open skills directory.

OverviewHow to installFeaturesFAQ

## What is the typography-scale skill?

The typography-scale skill is part of the ui-design plugin in Owl-Listener's designer-skills pack. It makes your agent derive type sizes from a mathematical ratio, then set weights, line heights, letter spacing, font pairing and responsive rules, so a product reads consistently from caption to display.

Typography-scale lives in the ui-design plugin of Owl-Listener's designer-skills. The SKILL.md describes an expert in typographic systems, and asks the agent to build type scales that keep hierarchy, readability and rhythm consistent.

The description names two related skills. Readable-measure covers line length, and critique-typography reviews type, so this skill is the one that constructs the scale to begin with.

## Ratios and sizes

- Ratios: 1.25 for major third, 1.333 for perfect fourth.
- Sizes: caption 12, body small 14, body 16, subheading 20, H3 24, H2 32, H1 40 and display 48 to 64px.
- Weights: 400, 500, 600 and 700.

## Line height, spacing and pairing

Line height comes in tight 1.2, normal 1.5 and relaxed 1.75. Letter spacing runs from negative 0.02em through 0 to 0.05em. Font pairing allows a primary family, an optional secondary, and a mono face.

## Responsive rules

- Scale headings down on mobile.
- Keep body text at 16px or larger.
- Hold line length between 45 and 75 characters.

## Who the typography-scale skill is for

### Best for

- Building a scale from a ratio instead of picking sizes ad hoc.
- Limiting regular use to four or five sizes.
- Documenting each size's usage and testing with real content.
- Related: visual-hierarchy and better-typography.

### Not for

- Judging type on an existing screen, which the repository routes to the critique-typography skill.
- Choosing a ready font pairing, since the skill supplies no font library.

## Use it with UiChemy

A type scale becomes concrete in a Figma file. UiChemy Figma to WordPress converts that design into a WordPress site, and Composer writes HTML, CSS and JS in Elementor or Gutenberg. Click Get Started on uichemy.com. Related page: polish.

## How to install Typography Scale Skill: Sizes, Ratios and Measure

```
/plugin marketplace add Owl-Listener/designer-skills
```

CopyThe same plugin has /ui-design:type-system, which the README describes as covering scale, weights, line heights, measure and responsive behaviour.

1. ### Register the marketplace

   Paste the command above into the agent. It only records the source repository and installs nothing yet.
2. ### Install ui-design

   Run `/plugin install ui-design@designer-skills`, or tick the plugin on the Discover tab of /plugin. typography-scale is included.
3. ### Gemini CLI

   Per the README, copy the repository's .gemini/extensions contents into a .gemini/extensions folder in your project.
4. ### Make the request

   Describe the product and ask for a type scale. Say which ratio you prefer, or let it choose.

### Check that it loaded

Ask for a scale for one product. The reply should show a ratio, sizes from caption to display, line heights and a mobile rule that keeps body at 16px.

Read the official instructions on GitHub

## Key features

- **Ratio-based scale**Sizes derive from a ratio, 1.25 for major third or 1.333 for perfect fourth.
- **Named sizes**Caption 12, body small 14, body 16, subheading 20, H3 24, H2 32, H1 40 and display 48 to 64px.
- **Weight set**Weights of 400, 500, 600 and 700 cover regular through bold.
- **Line heights**Tight 1.2, normal 1.5 and relaxed 1.75 suit headings, body and loose text.
- **Letter spacing**Values of negative 0.02em, 0 and 0.05em adjust tracking by role.
- **Font pairing**A primary family, an optional secondary and a mono face are defined.
- **Mobile adjustment**Headings scale down on mobile, with body text staying at 16px or more.
- **Measure**Line length is held between 45 and 75 characters.
- **Practical limits**Four to five sizes in regular use, tested with real content and documented for usage.

## Frequently asked questions

What does the typography-scale skill do?

It directs an AI agent to build a type scale from a mathematical ratio, then assign sizes, weights, line heights, letter spacing and font pairings. It is part of the ui-design plugin in Owl-Listener's designer-skills pack and aims for consistent hierarchy.

How do I install typography-scale?

Run /plugin marketplace add Owl-Listener/designer-skills, then /plugin install ui-design@designer-skills. Gemini CLI users copy the repository's .gemini/extensions contents into their project, following the README. Typography-scale ships inside the ui-design plugin, so there is no separate install step to run afterwards.

Which ratios does it suggest?

It names 1.25, the major third, and 1.333, the perfect fourth. Best practices say to use a mathematical ratio, and to keep only four or five sizes in regular use, so the scale stays small and usable.

What sizes does it produce?

Caption at 12, body small at 14, body at 16, subheading at 20, H3 at 24, H2 at 32, H1 at 40 and display from 48 to 64px. These are the skill's reference values, which you can adjust for your product.

What does it say about line length?

Keep it between 45 and 75 characters. The description also points to a separate readable-measure skill for deeper work on that topic. On mobile, headings scale down while body text stays at 16px or larger.

Which agents does it work with?

The README names Claude Code and Gemini CLI as the target agents for the pack. No other agents are named. The skill is plain instruction text, so other tools reading skill folders might load it, but that is not promised.

Can it choose fonts for me?

It structures a pairing as a primary family, an optional secondary and a mono face, but it does not supply a font library. Pick the families yourself, then apply the scale to them.

What license is it under?

GitHub lists the designer-skills repository as MIT licensed. That covers reading and reusing the skill text. Read the repository's license file for the full terms before you bundle files into anything you distribute.

Build with UiChemy

### Turn what your agent designs into a real WordPress site

Use skills like this to get better HTML, CSS and JS from your agent, then publish the result as editable WordPress.

Get Started

### Start from where you are

**I have a Figma design**Turn it into editable WordPress**I built it with an AI tool**Lovable, v0, Bolt, Claude and more**I have HTML, CSS and JS**Bring a build into WordPress**I want to design in WordPress**Composer, the AI visual editor

## More design skills

Design Skills · Web design and UX**Better Typography Skill: Type Scale, Wrapping and Punctuation**jakubkrehel/skills on GitHubDesign Skills · Web design and UX**Typography Audit Skill: 78 Rules for Web Type**mblode/agent-skills on GitHubDesign Skills · Web design and UX**Spacing System Skill: A Spacing Scale From One Base Unit**Owl-Listener/designer-skills on GitHubDesign Skills · Web design and UX**Web Typography Skill: Font Pairing and Type Rules for AI Agents**wondelai/skills on GitHub

## Also worth a look

Design MCPs · Design tools**pixelpact MCP Server: Measure a Built UI Against Its Reference**jamalkamaladdin/pixelpact on GitHubDesign MCPs · Design canvas tools**Penpot MCP**penpot/penpot on GitHubCompare · Head to head**Figma Make vs Lovable**Alternatives · Switching**Bolt Alternatives**

## Browse the directory

Skills, MCP servers, comparisons, alternatives and guides for design to WordPress work.

[**Design Skills**

Agent skills that sharpen design, layout and polish.

*Explore Now*](https://uichemy.com/design-skills/)[**Design MCPs**

MCP servers that connect your AI to design tools.

*Explore Now*](https://uichemy.com/design-mcps/)[**Compare**

AI and design tools side by side, with a verdict.

*Explore Now*](https://uichemy.com/compare/)[**Alternatives**

Ranked alternatives to the tools you already know.

*Explore Now*](https://uichemy.com/alternatives/)[**Solutions**

Step-by-step routes from a design or AI build to WordPress.

*Explore Now*](https://uichemy.com/solutions/)
