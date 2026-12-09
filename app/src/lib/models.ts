import type { OfficialBrandId } from "@/components/BrandIcon";
import type { BrandFamily } from "@/components/ModelBrandIcon";

export type ModelFamilyId = "anthropic_claude_5" | "google_gemini" | "openai_codex";

export type TargetModelName =
  | "Claude Fable 5.2"
  | "Claude Opus 5.5"
  | "Claude Sonnet 5.5"
  | "Claude Haiku 5.5"
  | "Gemini Carbon"
  | "Gemini Neon"
  | "Gemini Hydrogen"
  | "OpenAI Astra"
  | "OpenAI Sol"
  | "OpenAI Terra"
  | "OpenAI Luna";

export type TechStackId = "react-ts-tailwind" | "nextjs-app-router" | "single-file-html";

export type QuantProfileId = "Q4_K_M" | "Q5_K_M" | "Q8_0";

export interface TargetModelOption {
  name: TargetModelName;
  /** Clean single-word display name shown in the brand-filtered picker */
  displayName: string;
  family: ModelFamilyId;
  familyLabel: string;
  brand: BrandFamily;
  requiredGate: string;
  styleNote: string;
}

/**
 * Exact curated order per brand:
 * - Claude: Fable, Opus, Sonnet, Haiku
 * - Gemini: Carbon, Neon, Hydrogen
 * - OpenAI: Astra, Sol, Terra, Luna
 */
export const TARGET_MODELS: TargetModelOption[] = [
  // Claude
  {
    name: "Claude Fable 5.2",
    displayName: "Fable",
    family: "anthropic_claude_5",
    familyLabel: "Claude",
    brand: "claude",
    requiredGate: "Code Ownership directive for greenfield consistency",
    styleNote: "Clear prose & conditional rules",
  },
  {
    name: "Claude Opus 5.5",
    displayName: "Opus",
    family: "anthropic_claude_5",
    familyLabel: "Claude",
    brand: "claude",
    requiredGate: "Explicit Anti-Slop Exclusions (no cream bg, no italic hero spans, no mono badges)",
    styleNote: "Goals, criteria & anti-slop guard",
  },
  {
    name: "Claude Sonnet 5.5",
    displayName: "Sonnet",
    family: "anthropic_claude_5",
    familyLabel: "Claude",
    brand: "claude",
    requiredGate: "Scope Guard (exact spec, build verification, zero unrequested extras)",
    styleNote: "UX rationale & strict scope guard",
  },
  {
    name: "Claude Haiku 5.5",
    displayName: "Haiku",
    family: "anthropic_claude_5",
    familyLabel: "Claude",
    brand: "claude",
    requiredGate: "Completion & Build Gate (all screens complete, typecheck clean)",
    styleNote: "Crisp directive action verbs",
  },
  // Gemini
  {
    name: "Gemini Carbon",
    displayName: "Carbon",
    family: "google_gemini",
    familyLabel: "Gemini",
    brand: "gemini",
    requiredGate: "Self-Reflection Checklist",
    styleNote: "Architecture & acceptance criteria",
  },
  {
    name: "Gemini Neon",
    displayName: "Neon",
    family: "google_gemini",
    familyLabel: "Gemini",
    brand: "gemini",
    requiredGate: "Self-Reflection Checklist",
    styleNote: "Markdown tables for tokens & states",
  },
  {
    name: "Gemini Hydrogen",
    displayName: "Hydrogen",
    family: "google_gemini",
    familyLabel: "Gemini",
    brand: "gemini",
    requiredGate: "Self-Reflection Checklist",
    styleNote: "Numbered file plan & exact tokens",
  },
  // OpenAI
  {
    name: "OpenAI Astra",
    displayName: "Astra",
    family: "openai_codex",
    familyLabel: "OpenAI",
    brand: "openai",
    requiredGate: "<ONE_SHOT_RUBRIC> visual & UX gate",
    styleNote: "6-section spec + one-shot rubric",
  },
  {
    name: "OpenAI Sol",
    displayName: "Sol",
    family: "openai_codex",
    familyLabel: "OpenAI",
    brand: "openai",
    requiredGate: "Full persistence + real test/build verification",
    styleNote: "Dense screens, tokens & criteria",
  },
  {
    name: "OpenAI Terra",
    displayName: "Terra",
    family: "openai_codex",
    familyLabel: "OpenAI",
    brand: "openai",
    requiredGate: "Full persistence + real test/build verification",
    styleNote: "File tree & phased build checks",
  },
  {
    name: "OpenAI Luna",
    displayName: "Luna",
    family: "openai_codex",
    familyLabel: "OpenAI",
    brand: "openai",
    requiredGate: "Full persistence + real test/build verification",
    styleNote: "File tree & one-shot sequence",
  },
];

export interface TechStackOption {
  id: TechStackId;
  label: string;
  shortLabel: string;
  brand: OfficialBrandId;
  directive: string;
}

export const TECH_STACKS: TechStackOption[] = [
  {
    id: "react-ts-tailwind",
    label: "React 19 + TS + Tailwind",
    shortLabel: "React",
    brand: "react",
    directive:
      "Modular React 19 + TypeScript + Tailwind CSS v4 component architecture (strictly NOT a single HTML file).",
  },
  {
    id: "nextjs-app-router",
    label: "Next.js App Router",
    shortLabel: "Next.js",
    brand: "nextjs",
    directive:
      "Next.js App Router (Server/Client boundary, TypeScript, Tailwind CSS) with explicit route & layout tree.",
  },
  {
    id: "single-file-html",
    label: "Single-File HTML Prototype",
    shortLabel: "HTML",
    brand: "html-5",
    directive:
      "Self-contained Single-File HTML Prototype (inline CSS/JS or CDN Tailwind) ready for instant browser preview.",
  },
];

export const QUANT_PROFILES: Record<
  QuantProfileId,
  { id: QuantProfileId; label: string; numCtx: number; tier: string; vramNote: string }
> = {
  Q4_K_M: {
    id: "Q4_K_M",
    label: "Compact",
    numCtx: 3072,
    tier: "< 6 GB VRAM / CPU",
    vramNote: "16 GB system RAM recommended",
  },
  Q5_K_M: {
    id: "Q5_K_M",
    label: "Balanced",
    numCtx: 4096,
    tier: "6–10 GB VRAM",
    vramNote: "Default precision & speed",
  },
  Q8_0: {
    id: "Q8_0",
    label: "Precision",
    numCtx: 6144,
    tier: "12 GB+ VRAM / Apple Silicon",
    vramNote: "Extended 6K context window",
  },
};

export function getTargetModelOption(name: TargetModelName): TargetModelOption {
  return TARGET_MODELS.find((m) => m.name === name) ?? TARGET_MODELS[2];
}

export function getTechStackOption(id: TechStackId): TechStackOption {
  return TECH_STACKS.find((s) => s.id === id) ?? TECH_STACKS[0];
}
