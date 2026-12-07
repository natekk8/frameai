# empty-error-states: a Claude skill · Skills Library

Catalogue/
Design & UX/
empty-error-states

Design & UX · Building & coding

# empty-error-states

`/empty-error-states`

Use when designing first-run screens, zero-result views, 404/500 pages, loading states, or failure messages that currently blame the user or say nothing useful.

For whom

- Software companies & IT
- Startup

Author
:   dresar ↗

Repository
:   ui-skill-2045 ↗

Licence
:   MIT

Last repository change
:   04.11.2026

Copy SKILL.md
Download .zip

Package: 5 files, LICENCJA-REPOZYTORIUM.txt and ZRODLO.txt with the source address · 15 KB · SHA-256 a8d1ff8ee2bb0ef7…

Through MCP
Claude.ai
Claude Code

1. Connect Claude to the library’s MCP server: `https://space-ei.sokolinski.com/skille/en/mcp` (instructions).
2. Ask Claude: `Install skill empty-error-states-272aa0`
3. Claude will show the score, risks and files, then save the skill with your consent.

1. Download the .zip package.
2. In Claude’s skills settings, choose to upload a custom skill and select the .zip file.
3. Enable the skill. Claude will use it when the conversation matches its description.

1. In your terminal: `curl -L https://space-ei.sokolinski.com/skille/en/pobierz/empty-error-states-272aa0 -o skill.zip && unzip skill.zip -d ~/.claude/skills/`
2. For a single project, extract to `.claude/skills/` inside the project directory.
3. Restart Claude Code and enter `/empty-error-states`.

## Assessment and security

100/ 100Class: good

**Format**25 / 25

Frontmatter with name and description, valid name, description up to 1,024 characters, name matching the folder.

**Discoverability**25 / 25

Description explains when to use the skill, has a reasonable length and uses third person.

**Content**35 / 35

At least 150 words and at most 500 lines, headings, step lists, examples or code.

**Hygiene**15 / 15

No placeholders such as TODO, no Windows paths, with a licence.

**Risk**no signals detected in the scan

Files in this package
:   5

Scripts
:   0

HTML comments
:   0

URLs in SKILL.md
:   1

**Deprecation**

No signals detected. Repository changed on 04.11.2026, without references to retired models or APIs.

**Licence**

MIT, open: use and modify while retaining author attribution.

## What it does and when to use it

Use when designing first-run screens, zero-result views, 404/500 pages, loading states, or failure messages that currently blame the user or say nothing useful.

Original author description

Use when designing first-run screens, zero-result views, 404/500 pages, loading states, or failure messages that currently blame the user or say nothing useful.

## How it works

1. When to use
2. Inputs to ask for
3. The four-part message
4. Workflow
5. Decision rules
6. Defaults
7. Anti-patterns
8. Pre-handoff checklist
9. Example prompt
10. Bahasa Indonesia

Original SKILL.md headings · 144 lines, 974 words

SKILL.md preview

```
---
name: empty-error-states
description: Use when designing first-run screens, zero-result views, 404/500 pages, loading states, or failure messages that currently blame the user or say nothing useful.
description_id: Gunakan saat merancang layar pertama, hasil kosong, halaman 404/500, loading, atau pesan kegagalan yang saat ini menyalahkan pengguna atau tidak menjelaskan apa pun.
version: 1.0.0
license: MIT
author: ui-skill-2045 contributors
category: components
themes: [soft-blue-neumorphism, glassmorphism, aurora-gradient, minimal-monochrome, brutalist-modern, cyber-neon, dark-neumorphism, bento-grid, editorial-serif, claymorphism, blueprint-grid]
tags: [empty-state, error-state, loading, onboarding, recovery, ux-writing]
source: https://github.com/pbakaus/impeccable
original_author: Paul Bakaus
original_license: Apache-2.0
upstream_commit: 695cea5c6d1cbd420fc331375c7ef126a774e5f7
---

> Derived work from `pbakaus/impeccable` (Apache-2.0), which itself started from Anthropic's
> `frontend-design`. This file has been rewritten and reorganized. See `MODIFICATIONS.md`,
> `LICENSE-UPSTREAM-paulbakaus.txt`, and `NOTICE-UPSTREAM.md`.

# Empty and Error States

Failure and emptiness are moments for direction, not mood. Tell the person what happened, what
it means, and what to do next.

## When to use

- First run: the user has no data yet.
- Zero results after a search or filter.
- A request fails, times out, or returns a 404/500.
- A permission is missing.
- Content is loading and the layout jumps.
- An action succeeds but nothing confirms it.

## Inputs to ask for

1. The cause: no data, no match, no permission, network failure, server failure.
2. Whether retry is possible and safe.
3. The next best action.
4. Who can unblock the user.
5. The product voice: formal, conversational, technical.

## The four-part message

Every empty or error state answers:

1. **What happened** — specific, in the interface's voice.
2. **Why** — only if known. Never invent a cause.
3. **What to do next** — one primary action, plus one escape hatch.
4. **What it costs** — only when relevant (data is safe, nothing was charged).

Example:

> **No invoices yet**
> Invoices appear here after you send your first one.
> [Create invoice] [Import from CSV]

Example error:

> **We couldn't load your invoices**
> The connection dropped before the list arrived. Your data is safe.
> [Try again] [Check status]

## Workflow

1. **Classify the state.** Empty-because-new, empty-because-filtered, empty-because-error,
   empty-because-permission. They need different copy and actions.
2. **Preserve context.** Keep the page frame, navigation, and filters visible. Never replace the
   whole app with a full-screen illustration.
3. **Write the headline as the state, not an apology.** “No results for ‘budi’” beats
   “Oops!”.
4. **Give one primary action.** “Clear filters”, “Create project”, “Retry”, “Request access”.
5. **Provide an escape hatch.** Link to help, status page, or a support path.
6. **Design the loading state as the final layout.** Use skeletons with the same dimensions as
   the content. Avoid spinners that replace the page.
7. **Handle partial failure.** If one widget fails, fail that widget, not the dashboard.
8. **Make retry idempotent and visible.** Disable while retrying, announce the result.

## Decision rules

- **Never blame the user.** “You entered the wrong email” → “That email doesn’t match our
  records.”
- **Never say “Something went wrong.”** Name the operation that failed.
- **Never use “Oops”, “Whoops”, or an exclamation mark** for a real failure.
- **Do not show a stack trace, status code, or request ID as the only explanation.** Keep the
  ID as secondary detail for support.
- **Distinguish empty from error.** An empty list is not a failure.
- **Distinguish no-results from no-data.** “No matches” must offer “clear filters”; “no data”
  must offer creation.
- **A 404 is not a dead end.** Offer search, navigation, and the closest relevant link.
- **Skeletons must not lie about layout.** If the final card is 320px tall, the skeleton is
  320px tall.

## Defaults

| State | Headline pattern | Primary action |
|---|---|---|
| First run | “[Object] will appear here” | Create / import |
| No results | “No results for ‘[query]’” | Clear filters |
| Network error | “We couldn’t load [object]” | Try again |
| Permission | “You don’t have access to [object]” | Request access |
| 404 | “We couldn’t find that page” | Go home / search |
| 500 | “This page didn’t load” | Reload / status |
| Success | “[Object] saved” | View / undo |
| Loading | No headline | Skeleton |

## Anti-patterns

- A sad-face illustration and no action.
- “Oops! Something went wrong.” with no retry.
- A full-screen error that hides navigation.
- A spinner that replaces the entire layout.
- An empty state that says “No data” without explaining how data arrives.
- A success toast that says “Success” without naming what succeeded.
- An error that exposes a raw stack trace to end users.
- A retry button that fires multiple requests while already retrying.
- A 404 page with only “404”.

## Pre-handoff checklist

- [ ] Every state names the operation and the next action.
- [ ] Empty, no-results, error, and permission are distinct.
- [ ] Loading skeleton matches final layout dimensions.
- [ ] Retry is disabled while in flight and announces the result.
- [ ] Navigation and filters remain visible.
- [ ] Copy is in the interface voice, sentence case, no blame.
- [ ] Success confirms the specific change.
- [ ] Screen reader announcements use `role="status"` or `role="alert"` appropriately.

## Example prompt

> “Halaman daftar proyek kami menampilkan layar kosong saat filter tidak menemukan apa pun.
> Perbaiki agar pengguna tahu harus apa.”

Expected result: separate “no projects yet” and “no matches for filters” states, a clear-filter
action, preserved filter chips, and a create action when the account is genuinely empty.

## Bahasa Indonesia

**Kapan dipakai:** saat merancang layar pertama, hasil kosong, 404/500, loading, atau pesan
gagal.

**Langkah:** klasifikasikan state → pertahankan konteks halaman → tulis judul yang spesifik →
beri satu aksi utama dan satu jalan keluar → rancang skeleton sesuai layout akhir → tangani
kegagalan sebagian → buat retry yang aman.

**Default:** “No results for ‘…’” + “Clear filters”; “We couldn’t load …” + “Try again”;
skeleton seukuran konten asli; toast sukses menyebut objek yang berubah.

**Larangan:** “Oops!”, “Something went wrong” tanpa detail, menyalahkan pengguna, stack trace
sebagai penjelasan utama, spinner menutup seluruh layout, error full-screen tanpa navigasi.

## Attribution

Ditulis ulang dari `pbakaus/impeccable` (Apache-2.0, Paul Bakaus), yang dimulai dari
`anthropics/skills` `frontend-design`. Teks lisensi dan NOTICE asli disertakan. Perubahan:
pola empat bagian, tabel default, dan checklist ditambahkan; tidak ada kode upstream yang
disalin.
```

Files in this package (5)

- LICENSE-UPSTREAM 11 KB
- MODIFICATIONS.md 1 KB
- NOTICE-UPSTREAM.md 1 KB
- SKILL.md 7 KB
- preview/index.html 18 KB

## Versions

The database has no other skills named empty-error-states.

Database snapshot: 13.11.2026 · package version a8d1ff8ee2bb (SHA-256 digest of the entire package)

Downloads in the last 30 days: 0 · ranking

Report a problem with this skill: harmful content, incorrect descriptions or an author’s removal request.

## Similar skills

- 95ux-empty-states
  Design or critique empty states — first-use screens, cleared states, no-results pages, and 404s that explain why the screen is empty and guide the next action instead of dead-ending. Trigger when the user asks to design or review an empty state, blank screen, zero-data view,…
- 100apple-hig-empty-states
  Use when designing or implementing empty, first-run, no-result, offline, error, or waiting states in Apple-platform apps — every empty state explains what is missing, why it matters, and what to do next.
- 90empty-and-error-states
  Design the empty, loading, error, and edge states that most designs skip but users constantly hit. Use when designing any screen that can be empty, loading, or fail, which is nearly all of them.
- 100interaction-feedback-and-forms
  Use when designing forms and input, validation, error messages, alerts and confirmations, loading, empty and error states, buttons, haptics, toasts, microinteractions or motion, or login and sign-up screens. Do not use for navigation structure (navigation-and-flows), colour and…
- 85designing-interaction-states
  Designs the states screens actually spend their time in — first-run and empty states, loading and skeletons, inline validation and error messages, success feedback, destructive confirmations, and the microcopy for each — so a product feels finished instead of only working on the…
- 100design-empty-states
  Transforming zero-data states into high-value onboarding experiences with contextual illustrations, empathetic copy, and prominent primary setup actions. Use when designing first-time user flows, zero-search results screens, empty lists, dashboards with no activity, or missing item views.
