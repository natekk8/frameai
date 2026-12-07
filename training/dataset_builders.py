import re
import json
import random

DOMAINS = [
    {
        "name": "SaaS Workspace",
        "archetype": "High-Density Workspace",
        "products": [
            ("PulseOps", "an incident & SLO workspace for SRE teams", "panel incydentów i SLO dla zespołów SRE"),
            ("LedgerFlow", "an agency invoicing and recurring billing cockpit", "panel fakturowania i subskrypcji dla agencji"),
            ("DocForge", "a collaborative API specification & release notes studio", "studio do dokumentacji API i release notes"),
            ("SprintDock", "a keyboard-first engineering issue tracker", "lekki tracker zadań dla zespołów produktowych"),
            ("VaultSync", "a secrets & environment configuration manager", "menedżer sekretów i zmiennych środowiskowych"),
        ],
        "entities": ["Workspace", "Project", "Item", "AuditEvent", "Member"],
        "routes": ["/workspace", "/workspace/items", "/workspace/items/:id", "/workspace/settings"],
        "bg_oklch": "oklch(0.14 0.008 260)",
        "surface_oklch": "oklch(0.18 0.008 260)",
        "elevated_oklch": "oklch(0.22 0.008 260)",
        "text_oklch": "oklch(0.95 0.005 260)",
        "accent_oklch": "oklch(0.65 0.19 250)",
    },
    {
        "name": "Fintech / Dashboard",
        "archetype": "High-Density Workspace",
        "products": [
            ("ClearTreasury", "a multi-currency cashflow & treasury dashboard", "panel cashflow i wielowalutowego skarbca dla CFO"),
            ("MarginIQ", "a unit-economics and cohort margin analyzer", "analityka marży jednostkowej i kohort dla SaaS"),
            ("RiskPulse", "a real-time fraud & chargeback triage console", "konsola do wykrywania fraudów i chargebacków"),
            ("TaxPilot", "a quarterly VAT & ledger reconciliation hub", "centrum uzgodnień VAT i księgowości"),
            ("YieldGrid", "a fixed-income portfolio allocation monitor", "monitor alokacji portfela obligacji"),
        ],
        "entities": ["Account", "Transaction", "LedgerEntry", "AlertRule", "Report"],
        "routes": ["/overview", "/transactions", "/reconciliation", "/rules", "/settings"],
        "bg_oklch": "oklch(0.13 0.01 250)",
        "surface_oklch": "oklch(0.17 0.01 250)",
        "elevated_oklch": "oklch(0.21 0.01 250)",
        "text_oklch": "oklch(0.95 0.004 250)",
        "accent_oklch": "oklch(0.68 0.16 175)",
    },
    {
        "name": "E-commerce",
        "archetype": "Warm Consumer",
        "products": [
            ("RoastCraft", "a specialty coffee subscription & bean configurator", "sklep i konfigurator subskrypcji kawy specialty"),
            ("FieldPack", "a modular technical backpack storefront", "sklep z modułowymi plecakami technicznymi"),
            ("LoomHome", "a made-to-order linen bedding & swatch shop", "sklep z pościelą lnianą na wymiar i próbkami"),
            ("BikeLab", "a custom gravel bike builder & parts catalog", "konfigurator rowerów gravel i katalog części"),
            ("Ceramika", "a small-batch stoneware & tableware store", "butik z rzemieślniczą ceramiką stołową"),
        ],
        "entities": ["Product", "Variant", "CartItem", "CheckoutOrder", "SavedAddress"],
        "routes": ["/", "/catalog", "/product/:slug", "/cart", "/checkout"],
        "bg_oklch": "oklch(0.98 0.006 85)",
        "surface_oklch": "oklch(0.95 0.008 85)",
        "elevated_oklch": "oklch(0.995 0.003 85)",
        "text_oklch": "oklch(0.18 0.01 60)",
        "accent_oklch": "oklch(0.55 0.17 38)",
    },
    {
        "name": "Landing Page",
        "archetype": "Swiss Grid / Brutalist",
        "products": [
            ("Kinetik", "a deterministic WebGPU inference engine showcase", "strona produktowa silnika inferencji WebGPU"),
            ("Monolith Studio", "an industrial design & hardware architecture studio", "strona portfolio studia wzornictwa przemysłowego"),
            ("ChronoDB", "a time-series database launch site & benchmark hub", "landing page bazy szeregów czasowych z benchmarkami"),
            ("GridPress", "an independent typographic publishing house", "witryna niezależnego wydawnictwa typograficznego"),
            ("VectorCore", "a CAD kernel SDK developer landing page", "strona deweloperska SDK jądra CAD"),
        ],
        "entities": ["CaseStudy", "BenchmarkRow", "ReleaseNote", "ContactInquiry"],
        "routes": ["/", "/work", "/benchmarks", "/docs", "/contact"],
        "bg_oklch": "oklch(0.99 0.002 90)",
        "surface_oklch": "oklch(0.96 0.003 90)",
        "elevated_oklch": "oklch(1.0 0 0)",
        "text_oklch": "oklch(0.12 0.005 260)",
        "accent_oklch": "oklch(0.56 0.23 26)",
    },
    {
        "name": "Creative Editor",
        "archetype": "Tactile / Hardware-Inspired",
        "products": [
            ("PatchBay", "a browser modular synth & step sequencer", "przeglądarkowy syntezator modularny i sekwencer"),
            ("FrameCut", "a frame-accurate timeline & motion curve editor", "edytor osi czasu i krzywych animacji w przeglądarce"),
            ("TypeSpecimen", "a variable font axis & optical-size lab", "laboratorium zmiennych fontów i skali optycznej"),
            ("ShaderBench", "a node-based GLSL/WGSL shader playground", "edytor shaderów WGSL oparty na węzłach"),
            ("ColorLab", "a perceptual OKLCH & APCA palette studio", "studio palet kolorystycznych OKLCH i kontrastu APCA"),
        ],
        "entities": ["Document", "Layer", "Keyframe", "Preset", "ExportJob"],
        "routes": ["/studio", "/studio/:docId", "/presets", "/export"],
        "bg_oklch": "oklch(0.15 0.006 240)",
        "surface_oklch": "oklch(0.19 0.006 240)",
        "elevated_oklch": "oklch(0.23 0.006 240)",
        "text_oklch": "oklch(0.94 0.004 240)",
        "accent_oklch": "oklch(0.70 0.19 45)",
    },
    {
        "name": "Social / AI App",
        "archetype": "Translucent Spatial Chrome",
        "products": [
            ("ThreadWeave", "a citation-backed research notebook & AI chat", "notatnik badawczy z czatem AI i cytowaniami"),
            ("CritiqueClub", "an async design review & pinboard community", "społeczność do asynchronicznych przeglądów UI"),
            ("VoiceMemoAI", "a meeting transcription & action-item inbox", "skrzynka transkrypcji spotkań i zadań AI"),
            ("PromptDiff", "a collaborative prompt evaluation & versioning feed", "narzędzie do ewaluacji i wersjonowania promptów"),
            ("ReadingRoom", "a curated long-form highlights & annotation feed", "aplikacja do czytania i adnotacji artykułów"),
        ],
        "entities": ["Thread", "Message", "Citation", "Collection", "Member"],
        "routes": ["/feed", "/threads/:id", "/collections", "/settings"],
        "bg_oklch": "oklch(0.14 0.012 270)",
        "surface_oklch": "oklch(0.18 0.012 270)",
        "elevated_oklch": "oklch(0.22 0.012 270)",
        "text_oklch": "oklch(0.95 0.005 270)",
        "accent_oklch": "oklch(0.67 0.17 215)",
    },
]

def parse_anti_patterns(path: str) -> list[dict]:
    patterns = []
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            m = re.match(r"^(\d+)\.\s+\*\*(.+?)\*\*\s+—\s+(.+?)\s+→\s+(.+)$", line.strip())
            if m:
                patterns.append({
                    "id": int(m.group(1)),
                    "name": m.group(2).strip(),
                    "evidence": m.group(3).strip(),
                    "fix": m.group(4).strip(),
                })
    return patterns

def render_handoff_body(domain: dict, prod_en: str, prod_desc_en: str, target_model: str, adapters: dict, knowledge_snippet: str) -> str:
    rule = adapters["model_rules"][target_model]
    family = rule["family"]
    arch = domain["archetype"]
    entities = ", ".join(domain["entities"])
    routes = ", ".join(domain["routes"])

    safe_snippet = re.sub(r"\s+", " ", knowledge_snippet[:240]).strip()
    safe_snippet = re.sub(r"<(/?[A-Za-z_][A-Za-z0-9_-]*)>", r"`<\1>`", safe_snippet)
    # Strip any remaining lone <tag> outside backticks for strict Gemini XML-free hygiene
    safe_snippet = safe_snippet.replace("<", "&lt;").replace(">", "&gt;") if family == "google_gemini" else safe_snippet

    core_specs = (
        f"- **FACT:** Product is {prod_en} ({prod_desc_en}).\n"
        f"- **DECISION:** Aesthetic archetype is **{arch}**; primary stack is TypeScript + React/Next.js + Tailwind CSS + shadcn/ui + Motion + Lucide.\n"
        f"- **ASSUMPTION:** Responsive desktop-first workspace down to `375px` mobile with `100dvh` safe-area support.\n"
        f"- **Core Loop:** Capture/filter input -> inspect structured detail -> execute primary mutation with optimistic or skeleton feedback -> verify outcome.\n"
        f"- **Domain Entities:** {entities}.\n"
        f"- **Routes:** {routes}.\n"
        f"- **OKLCH Surfaces:** Canvas `{domain['bg_oklch']}`, Card `{domain['surface_oklch']}`, Elevated `{domain['elevated_oklch']}` (`ΔL ≈ 0.04`), Text `{domain['text_oklch']}`, Accent `{domain['accent_oklch']}` (<10% viewport).\n"
        f"- **Contrast & Type:** WCAG 2.2 AA (`>= 4.5:1` text, `>= 3:1` controls/focus) + APCA (`Lc >= 75` body, `Lc >= 60` headings, `Lc >= 45` muted). Fluid headings via `clamp(1.5rem, 1.1rem + 2vw, 2.75rem)`. Numeric metrics MUST use `font-variant-numeric: tabular-nums`.\n"
        f"- **Geometry & States:** 4px/8px spacing grid; concentric corners `inner = max(0px, outer - inset)`; `min-w-0` on all flex/grid text wrappers; full state matrix (`loading` skeleton, 4 `empty` variants: First-use / Cleared / No Results / Permission Gate, `error` 4xx/5xx/offline, `overflow`).\n"
        f"- **Motion:** Springs `ζ >= 0.85` (e.g. `stiffness: 420, damping: 34, mass: 1`); `0 ms` delay on `Cmd+K`/menus; `1:1` drag tracking; `transform`/`opacity` only; `prefers-reduced-motion: reduce` disables spatial translation.\n"
        f"- **Domain Principle Applied:** {safe_snippet}"
    )

    acceptance = (
        "- **Given** the primary list is empty on first visit, **When** the route mounts, **Then** the First-use empty state renders with a single clear onboarding CTA and zero layout shift.\n"
        "- **Given** an input field loses focus with invalid data, **When** `onBlur` fires, **Then** an accessible inline error (`aria-describedby`) appears immediately and clears `onChange` once valid.\n"
        "- **Given** the user presses `Cmd+K` (or `Ctrl+K`), **When** the command palette opens, **Then** it renders in `0 ms` with trapped keyboard focus and closes cleanly on `Escape`."
    )

    if family == "anthropic_claude_5":
        gate_map = {
            "Claude Haiku 5.5": "## Completion & Build Gate\nCreate every route, state variant, and interactive control listed above without leaving placeholders. Wire state transitions completely and run `npx tsc --noEmit` and `npm run build` before reporting completion.",
            "Claude Sonnet 5.5": "## Scope Guard\nBuild exactly the screens, states, and contracts specified above—nothing more. Once `npx tsc --noEmit` and `npm run build` pass cleanly, stop immediately without adding unrequested features or unrelated refactors.",
            "Claude Opus 5.5": "## Explicit Anti-Slop Exclusions\nExclude generic AI template clichés: no cream-tinted fake editorial backgrounds unless specified, no decorative italic spans inside hero headlines, no `01 / 02 / 03` numbered section badges, no decorative monospace category pills, and no pill-shaped gradient buttons.",
            "Claude Fable 5.2": "## Code Ownership\nYou are the owner and architect of this codebase. Keep components single-purpose, reuse shared layout and validation helpers rather than duplicating logic, and apply conditional safeguards whenever user input or async state changes.",
        }
        return (
            f"## Product Vision & Motivation\n"
            f"Build **{prod_en}**, {prod_desc_en}. Every spacing, contrast, and motion choice exists to keep cognitive load low and give users immediate, trustworthy feedback without decorative clutter.\n\n"
            f"## Architecture, Tokens & States\n{core_specs}\n\n"
            f"## Screen & Interaction Contract\n"
            f"1. **Top Navigation / Command Bar:** Global search trigger (`Cmd+K`, `0 ms` open), route switcher, and primary CTA.\n"
            f"2. **Primary Workspace / Content Grid:** Asymmetric hierarchy prioritizing the Core Loop, with `44px` minimum mobile touch targets and container-query adaptation.\n"
            f"3. **Detail / Action Drawer:** Keyboard-trapped focus, `onBlur` validation, and explicit undo/confirmation for destructive actions.\n\n"
            f"## Acceptance Criteria\n{acceptance}\n\n"
            f"{gate_map[target_model]}"
        )

    if family == "google_gemini":
        extra = ""
        if target_model == "Gemini Hydrogen":
            extra = (
                "## File-by-File Build Plan\n"
                "1. `src/styles/tokens.css` — OKLCH surface layers, APCA-checked foregrounds, concentric radius vars.\n"
                "2. `src/lib/validation.ts` — `onBlur` + `onChange` clear validation helpers.\n"
                "3. `src/components/Shell.tsx` — Sticky chrome, `Cmd+K` command palette (`0 ms`), mobile bottom sheet.\n"
                "4. `src/components/StateMatrix.tsx` — Skeletons, 4 empty states, 4xx/5xx error recovery.\n"
                "5. `src/app/page.tsx` — Primary screen Top-to-Bottom layout.\n\n"
            )
        elif target_model == "Gemini Neon":
            extra = (
                "## Design Token & Breakpoint Matrix\n"
                "| Token | Value | Purpose |\n"
                "|---|---|---|\n"
                f"| `--bg-canvas` | `{domain['bg_oklch']}` | Base layer |\n"
                f"| `--bg-surface` | `{domain['surface_oklch']}` | Card layer (`ΔL ≈ 0.04`) |\n"
                f"| `--text-primary` | `{domain['text_oklch']}` | `APCA Lc >= 75` |\n"
                f"| `--accent` | `{domain['accent_oklch']}` | Primary CTA (<10% area) |\n\n"
            )
        return (
            f"# CRITICAL CONSTRAINTS\n"
            f"- MUST enforce `{arch}` aesthetic with zero AI slop (no purple gradients, no bare Inter, no dead buttons).\n"
            f"- MUST implement all 4 empty-state variants, skeleton loading, `tabular-nums`, `min-w-0`, and `prefers-reduced-motion`.\n\n"
            f"# Product Architecture: {prod_en}\n{core_specs}\n\n"
            f"{extra}"
            f"## Acceptance Criteria\n{acceptance}\n\n"
            f"## Self-Reflection Checklist\n"
            f"- [ ] All routes and interactive controls implemented without stubs.\n"
            f"- [ ] WCAG 2.2 AA (`>= 4.5:1`) and APCA (`Lc >= 75`) verified across states.\n"
            f"- [ ] Mobile `375px` (`100dvh`, `>= 44px` tap targets) and `Cmd+K` (`0 ms`) tested.\n"
            f"- [ ] `npx tsc --noEmit` and `npm run build` pass with zero errors."
        )

    # OpenAI family
    rubric = ""
    if target_model == "OpenAI Astra":
        rubric = (
            "\n<ONE_SHOT_RUBRIC>\n"
            "- Visual Hierarchy: Clear primary focal point, zero uniform card grids (10/10).\n"
            "- Perceptual Color & Contrast: OKLCH layers, APCA Lc >= 75 body, <10% accent.\n"
            "- State Completeness: Loading skeletons, 4 empty variants, 4xx/5xx errors, overflow.\n"
            "- Motion & Ergonomics: ζ >= 0.85 springs, 0 ms Cmd+K, transform/opacity only.\n"
            "- Verification: Real build and typecheck pass before yielding.\n"
            "</ONE_SHOT_RUBRIC>\n"
        )
    ref_comp = ""
    if target_model in ("OpenAI Luna", "OpenAI Terra"):
        ref_comp = (
            "\n<reference_component>\n"
            "```tsx\n"
            "export function MetricValue({ value }: { value: string }) {\n"
            "  return <span className=\"font-mono tabular-nums tracking-tight min-w-0 truncate\">{value}</span>;\n"
            "}\n"
            "```\n"
            "</reference_component>\n"
        )
    return (
        f"# Identity\n"
        f"You are building **{prod_en}** ({prod_desc_en}) using TypeScript, React/Next.js, Tailwind CSS, shadcn/ui, Motion, and Lucide.\n\n"
        f"<context>\n{core_specs}\n</context>\n\n"
        f"# Architecture\nEntities: {entities}. Routes: {routes}.{ref_comp}\n\n"
        f"# UI/UX\nArchetype: {arch}. Strictly enforce OKLCH layers, concentric radii, `tabular-nums`, and zero AI slop.\n\n"
        f"# Pages\nImplement every route with full Top-to-Bottom spatial layout and complete state matrix.\n\n"
        f"# Agent Instructions\n"
        f"Resolve the entire application specification before yielding control. Run `npx tsc --noEmit` and `npm run build` to verify.\n\n"
        f"## Acceptance Criteria\n{acceptance}\n"
        f"{rubric}"
    )
