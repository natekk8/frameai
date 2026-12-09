import {
  type ModelFamilyId,
  type TargetModelName,
  type TechStackId,
} from "./models";

export interface DiscoveryCardOption {
  label: string;
  description: string;
}

export interface DiscoveryCard {
  id: string;
  question: string;
  why: string;
  options: DiscoveryCardOption[];
  allow_other: boolean;
}

export type FrameOutputMode =
  | "DISCOVERY_SHORT"
  | "DISCOVERY_LONG"
  | "DESIGN_CRITIQUE"
  | "BLUEPRINT_HANDOFF";

export interface ParsedFrameResponse {
  think: string | null;
  bodyText: string;
  preamble: string;
  discoveryCards: DiscoveryCard[] | null;
  handoffPrompt: string | null;
  handoffStreaming: boolean;
  mode: FrameOutputMode;
}

export interface RewardBreakdown {
  formatAndHygiene: number;
  modeCompliance: number;
  blueprintLinter: number;
  penalties: number;
  total: number;
  maxPossible: number;
  scorePct: number;
  hasCjkOrCyrillic: boolean;
  hasTurnHallucination: boolean;
  passedRules: string[];
  failedRules: string[];
  repairDirectives: string[];
}

export interface ValidationMeta {
  mode?: FrameOutputMode;
  targetModel: TargetModelName;
  stack: TechStackId;
  deepBlueprint: boolean;
  allowRbac?: boolean;
}

const RE_THINK = /^\s*<think>([\s\S]*)<\/think>\s*/;
const RE_DISCOVERY_CARDS = /<discovery_cards>\s*([\s\S]*?)\s*<\/discovery_cards>/;
const RE_HANDOFF = /(?<!`)<handoff_prompt>(?!`)\s*([\s\S]*?)\s*<\/handoff_prompt>/gi;
const RE_HANDOFF_OPEN = /(?<!`)<handoff_prompt>(?!`)/gi;
const RE_CONFIRMATION_GATE = /<confirmation_gate>[\s\S]*?(?:<\/confirmation_gate>|$)/gi;
const RE_TRAILING_CONFIRM_LINE =
  /\n+(?:#{1,3}\s*Confirmation(?:\s+Gate)?\s*\n+)?(?:Confirm that you have received[\s\S]*|Please confirm (?:that )?you (?:have received|understand|are ready)[\s\S]*|Wait for (?:user )?confirmation before[\s\S]*)$/i;
const RE_TURN_HALLUCINATION =
  /(?:\n\s*user\s*\n|\n\s*User\s*:|\n\s*Human\s*:|\n\s*Assistant\s*:|<\|im_start\|>\s*user)/i;
const RE_CJK_CYRILLIC =
  /[\u4e00-\u9fff\u3400-\u4dbf\u3040-\u30ff\uac00-\ud7af\u0400-\u04ff]/;
const RE_RBAC =
  /\b(rbac|role[- ]based|uprawnienia ról|role użytkowników|admin\s*\/\s*editor|permission matrix|macierz uprawnień|podział ról)\b/i;
const RE_SYCOPHANCY =
  /(?:świetny pomysł|super pomysł|doskonały pomysł|genialny pomysł|brzmi świetnie|świetny wybór|bardzo dobry pomysł|great idea|awesome idea|love that idea|fantastic choice|sounds great|excellent idea|brilliant idea)/i;
const RE_ASSERTIVE_REJECTION =
  /(?:odradzam|nie rób|nie stosuj|nie należy|błęd|antywzor|anty-wzor|narusza|psuje|szkodzi|nie nadają się|spowodują|obniżają|zamiast tego|rekomenduję|zastosuj|wymień|zrezygnuj|odrzuć|nie rekomenduję|nie używaj|do not|don't|avoid|anti-pattern|violates|degrades|will degrade|will cause|will break|will fail|introduces|creates|harms|instead|replace with|reject|strongly advise against|fails wcag|breaks|hurts)/i;
const RE_ENGINEERING_METRICS =
  /(?:onblur|on_blur|0\s*ms|apca|\blc\s*(?:>=|≥|>)?\s*\d+|wcag|oklch|Δl|delta\s*l|0\.04|ζ\s*(?:>=|≥|>)?\s*0\.85|damping|min-w-0|tabular-nums|fitts|\bcls\b|120\s*hz|8\.33\s*ms|clamp\(|44\s*(?:px|pt)|48\s*dp|100dvh|concentric|4\.5\s*:\s*1|3\s*:\s*1|prefers-reduced-motion|transform|opacity|100\s*ms|200%)/gi;
const RE_XML_SECTION_TAG =
  /<\/?(?:context|constraints|instructions|rubric|one_shot_rubric|reference_component|system|task|output|rules|examples|thinking|plan|architecture|pages|ui_ux|spec)\b[^>]*>/i;
const RE_COT_REQUEST =
  /(?:print your (?:thinking|reasoning|chain[- ]of[- ]thought)|output your (?:thinking|reasoning|chain[- ]of[- ]thought)|show your (?:step[- ]by[- ]step )?reasoning|explain your thinking steps|think step by step in your output)/i;
const RE_TOKEN_BUDGET_LEAK =
  /\b\d{2,4}\s*[-–]\s*\d{2,4}\s*tokens?\b|\breasoning\s+budget\b/i;
const RE_CODE_BLOCK = /```[a-zA-Z0-9_-]*\n[\s\S]*?\n```/g;

export function normalizeThinkPrefix(text: string): string {
  const t = text || "";
  if (t.includes("</think>") && !/^\s*<think>/.test(t)) {
    return "<think>\n" + t;
  }
  return t;
}

export function resolveModelFamily(targetModel: string): ModelFamilyId {
  const t = (targetModel || "").trim().toLowerCase();
  if (
    t.includes("claude") ||
    t.includes("haiku") ||
    t.includes("sonnet") ||
    t.includes("opus") ||
    t.includes("fable")
  ) {
    return "anthropic_claude_5";
  }
  if (
    t.includes("gemini") ||
    t.includes("hydrogen") ||
    t.includes("neon") ||
    t.includes("carbon")
  ) {
    return "google_gemini";
  }
  return "openai_codex";
}

function validateDiscoveryCardsSchema(raw: unknown): { valid: boolean; reason?: string } {
  if (!Array.isArray(raw)) {
    return { valid: false, reason: "discovery_cards must be a JSON array" };
  }
  if (raw.length < 1 || raw.length > 3) {
    return { valid: false, reason: "discovery_cards must have 1 to 3 items" };
  }
  const allowedCardKeys = new Set(["id", "question", "why", "options", "allow_other"]);
  const allowedOptKeys = new Set(["label", "description"]);

  for (const item of raw) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      return { valid: false, reason: "each card must be an object" };
    }
    const card = item as Record<string, unknown>;
    for (const k of Object.keys(card)) {
      if (!allowedCardKeys.has(k)) {
        return { valid: false, reason: `unexpected key ${k}` };
      }
    }
    if (typeof card.id !== "string" || !/^[a-z][a-z0-9_]{1,47}$/.test(card.id)) {
      return { valid: false, reason: "invalid snake_case id" };
    }
    if (typeof card.question !== "string" || card.question.length < 8 || card.question.length > 220) {
      return { valid: false, reason: "invalid question length" };
    }
    if (typeof card.why !== "string" || card.why.length < 10 || card.why.length > 240) {
      return { valid: false, reason: "invalid why length" };
    }
    if (card.allow_other !== true) {
      return { valid: false, reason: "allow_other must be true" };
    }
    if (!Array.isArray(card.options) || card.options.length < 2 || card.options.length > 4) {
      return { valid: false, reason: "options must have 2 to 4 items" };
    }
    for (const opt of card.options) {
      if (!opt || typeof opt !== "object" || Array.isArray(opt)) {
        return { valid: false, reason: "each option must be an object" };
      }
      const o = opt as Record<string, unknown>;
      for (const k of Object.keys(o)) {
        if (!allowedOptKeys.has(k)) {
          return { valid: false, reason: `unexpected option key ${k}` };
        }
      }
      if (typeof o.label !== "string" || o.label.length < 2 || o.label.length > 80) {
        return { valid: false, reason: "invalid option label" };
      }
      if (typeof o.description !== "string" || o.description.length < 6 || o.description.length > 180) {
        return { valid: false, reason: "invalid option description" };
      }
    }
  }

  return { valid: true };
}

/**
 * Resilient extractor for UI rendering of <discovery_cards> JSON.
 * Handles fenced code blocks, trailing commas, wrapper objects, missing allow_other,
 * or string-only options so interactive question cards ALWAYS render.
 */
function extractDiscoveryCardsForUI(rawBlock: string): DiscoveryCard[] | null {
  let cleaned = rawBlock.trim();
  cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
  cleaned = cleaned.replace(/,\s*([}\]])/g, "$1");

  const firstBracket = cleaned.indexOf("[");
  const lastBracket = cleaned.lastIndexOf("]");
  if (firstBracket !== -1 && lastBracket > firstBracket) {
    cleaned = cleaned.slice(firstBracket, lastBracket + 1);
  }

  try {
    let parsed: unknown = JSON.parse(cleaned);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      const obj = parsed as Record<string, unknown>;
      if (Array.isArray(obj.cards)) parsed = obj.cards;
      else if (Array.isArray(obj.questions)) parsed = obj.questions;
      else parsed = [obj];
    }
    if (!Array.isArray(parsed) || parsed.length === 0) return null;

    const normalized: DiscoveryCard[] = [];
    parsed.forEach((rawItem, idx) => {
      if (!rawItem || typeof rawItem !== "object") return;
      const item = rawItem as Record<string, unknown>;
      const question = String(item.question ?? item.title ?? item.prompt ?? "").trim();
      if (!question) return;
      const why = String(item.why ?? item.rationale ?? item.description ?? "").trim();
      const rawOpts = Array.isArray(item.options)
        ? item.options
        : Array.isArray(item.choices)
          ? item.choices
          : [];

      const options: DiscoveryCardOption[] = [];
      for (const opt of rawOpts) {
        if (typeof opt === "string" && opt.trim()) {
          options.push({ label: opt.trim(), description: "" });
        } else if (opt && typeof opt === "object") {
          const o = opt as Record<string, unknown>;
          const label = String(o.label ?? o.title ?? o.name ?? o.value ?? "").trim();
          const description = String(o.description ?? o.detail ?? o.summary ?? "").trim();
          if (label) options.push({ label, description });
        }
      }

      if (options.length >= 1) {
        normalized.push({
          id: String(item.id ?? `decision_${idx + 1}`),
          question,
          why,
          options,
          allow_other: item.allow_other !== false,
        });
      }
    });

    return normalized.length > 0 ? normalized : null;
  } catch {
    return null;
  }
}

const RE_ALT_HANDOFF =
  /<(?:blueprint|specification|compiled_prompt|prompt)>\s*([\s\S]*?)\s*<\/(?:blueprint|specification|compiled_prompt|prompt)>/i;

/**
 * Heuristic fallback when the 4B model emits a complete architectural specification
 * prompt directly in Markdown (or inside a fenced ```markdown block) without wrapping
 * it in `<handoff_prompt>...</handoff_prompt>`.
 */
function extractUnwrappedBlueprint(afterThink: string): {
  preamble: string;
  handoffPrompt: string;
} | null {
  const trimmed = afterThink.trim();
  if (trimmed.length < 220) return null;

  // Case 1: Model wrapped the blueprint in a single large markdown/text code fence
  const fenceMatch = /```(?:markdown|md|prompt|text)?\s*\n([\s\S]{200,}?)\n```/i.exec(trimmed);
  if (fenceMatch) {
    const inner = fenceMatch[1].trim();
    const looksLikeSpec =
      /\bMUST\b/.test(inner) ||
      /^#{1,2}\s+/m.test(inner) ||
      /\boklch\(/i.test(inner) ||
      /\bAcceptance Criteria\b/i.test(inner);
    if (looksLikeSpec) {
      const before = trimmed.slice(0, fenceMatch.index).trim();
      return { preamble: before, handoffPrompt: inner };
    }
  }

  // Case 2: Bare Markdown blueprint starting with `# Identity`, `# CRITICAL CONSTRAINTS`, or `## ` headings
  const hasMust = /\bMUST\b/.test(trimmed);
  const hasMustNot = /\bMUST NOT\b/.test(trimmed);
  const hasGwt = /\bGiven\b/.test(trimmed) && /\bWhen\b/.test(trimmed) && /\bThen\b/.test(trimmed);
  const hasStrongHeader =
    /^#\s+(?:CRITICAL CONSTRAINTS|Identity|Architecture|Specification|Blueprint|System|UI\/UX)\b/im.test(
      trimmed
    ) ||
    /^##\s+(?:Architecture|Visual|Acceptance Criteria|State|Design System|Layout|Components)\b/im.test(
      trimmed
    );
  const headingCount = (trimmed.match(/^#{1,2}\s+\S+/gm) ?? []).length;

  const isLikelyBlueprint =
    (hasStrongHeader && (hasMust || hasGwt || headingCount >= 2)) ||
    (hasMust && hasMustNot && headingCount >= 2) ||
    (hasGwt && headingCount >= 2);

  if (!isLikelyBlueprint) return null;

  const firstHeadingIdx = trimmed.search(/^#{1,2}\s+\S+/m);
  if (firstHeadingIdx > 0 && firstHeadingIdx < 320) {
    const lead = trimmed.slice(0, firstHeadingIdx).trim();
    const spec = trimmed.slice(firstHeadingIdx).trim();
    return { preamble: lead, handoffPrompt: spec };
  }

  return { preamble: "", handoffPrompt: trimmed };
}

/**
 * Cleans an extracted `<handoff_prompt>` artifact so it is 100% ready to paste
 * directly into an autonomous coding agent (Claude Code / Antigravity / Codex):
 * - Strips any nested/stray `<handoff_prompt>` tags or leaked repair meta-chatter
 * - Strips `<confirmation_gate>...</confirmation_gate>` and pause/confirm requests
 *   that otherwise cause coding agents to stop instead of building!
 */
export function sanitizeHandoffArtifact(raw: string): string {
  let out = raw;

  // If a real `<handoff_prompt>` tag still exists inside (e.g. leaked preamble before it),
  // take everything after the LAST non-backticked `<handoff_prompt>` tag.
  const openMatches = Array.from(out.matchAll(/(?<!`)<handoff_prompt>(?!`)/gi));
  if (openMatches.length > 0) {
    const last = openMatches[openMatches.length - 1];
    if (last.index !== undefined) {
      out = out.slice(last.index + last[0].length);
    }
  }

  out = out.replace(/<\/handoff_prompt>/gi, "");

  // Strip any leading leaked repair chatter (e.g. `` ` for **Kinetix** by inserting... ``)
  // that precedes the actual Markdown specification root heading
  const firstHeading = out.search(/^(?:#{1,2}\s+\S+|<context>)/m);
  if (firstHeading > 0) {
    const prefix = out.slice(0, firstHeading).trim();
    const looksLikeLeakedChatter =
      /^`/.test(prefix) ||
      /\b(repaired|updated|inserted|preserving all existing|here is the|below is the|for \*\*)/i.test(
        prefix
      );
    if (looksLikeLeakedChatter) {
      out = out.slice(firstHeading);
    }
  }

  // Deterministically strip `<confirmation_gate>` blocks & pause-for-confirmation lines
  out = out.replace(RE_CONFIRMATION_GATE, "");
  out = out.replace(RE_TRAILING_CONFIRM_LINE, "");

  return out.trim();
}

export function parseFrameResponse(rawCompletion: string, forcedCritique = false): ParsedFrameResponse {
  const normalized = normalizeThinkPrefix(rawCompletion);
  const thinkMatch = RE_THINK.exec(normalized);
  let think = thinkMatch ? thinkMatch[1].trim() : null;
  let afterThink = thinkMatch ? normalized.slice(thinkMatch[0].length).trim() : normalized.trim();

  if (!thinkMatch && normalized.trimStart().startsWith("<think>") && !normalized.includes("</think>")) {
    think = normalized.replace(/^\s*<think>/, "").trim();
    afterThink = "";
  }

  const cardsMatch = RE_DISCOVERY_CARDS.exec(afterThink);
  const discoveryCards = cardsMatch ? extractDiscoveryCardsForUI(cardsMatch[1]) : null;

  // Match real block-level `<handoff_prompt>...</handoff_prompt>`, never inline backticked `` `<handoff_prompt>` ``
  const closedHandoffMatches = Array.from(afterThink.matchAll(RE_HANDOFF));
  const lastClosedHandoff =
    closedHandoffMatches.length > 0
      ? closedHandoffMatches[closedHandoffMatches.length - 1]
      : null;

  const altHandoffMatch = lastClosedHandoff ? null : RE_ALT_HANDOFF.exec(afterThink);

  let handoffPrompt: string | null = lastClosedHandoff
    ? sanitizeHandoffArtifact(lastClosedHandoff[1])
    : altHandoffMatch
      ? sanitizeHandoffArtifact(altHandoffMatch[1])
      : null;
  let handoffStreaming = false;
  let handoffStartIdx = lastClosedHandoff?.index ?? altHandoffMatch?.index ?? -1;

  if (handoffPrompt === null) {
    const openMatches = Array.from(afterThink.matchAll(RE_HANDOFF_OPEN));
    if (openMatches.length > 0) {
      const lastOpen = openMatches[openMatches.length - 1];
      if (lastOpen.index !== undefined) {
        handoffStartIdx = lastOpen.index;
        handoffPrompt = sanitizeHandoffArtifact(
          afterThink.slice(lastOpen.index + lastOpen[0].length)
        );
        handoffStreaming = true;
      }
    }
  }

  let preamble = afterThink;
  if (cardsMatch) {
    preamble = afterThink.slice(0, cardsMatch.index).trim();
  } else if (handoffStartIdx !== -1) {
    preamble = afterThink.slice(0, handoffStartIdx).trim();
  } else if (afterThink.includes("<discovery_cards>")) {
    preamble = afterThink.slice(0, afterThink.indexOf("<discovery_cards>")).trim();
  }

  // Fallback: if model forgot `<handoff_prompt>` tags on a full blueprint spec,
  // still promote it cleanly into the Artifact Document pane!
  if (
    !forcedCritique &&
    !discoveryCards &&
    !afterThink.includes("<discovery_cards>") &&
    handoffPrompt === null
  ) {
    const unwrapped = extractUnwrappedBlueprint(afterThink);
    if (unwrapped) {
      handoffPrompt = sanitizeHandoffArtifact(unwrapped.handoffPrompt);
      preamble = unwrapped.preamble;
    }
  }

  // Clean user-facing preamble of stray XML tag mentions, confirmation gates, or leaked repair meta-reasoning
  preamble = preamble
    .replace(RE_CONFIRMATION_GATE, "")
    .replace(/<\/?think>/gi, "")
    .replace(/`?<\/?handoff_prompt>`?/gi, "specification")
    .replace(/\s{2,}/g, " ")
    .trim();

  if (
    /\b(first,\s*then|i must not|wrapped strictly|repaired specification|never mentioning|missing requirements|repair only)\b/i.test(
      preamble
    ) ||
    /^`[^`]*$/.test(preamble)
  ) {
    preamble = "";
  }

  const cleanBodyText = afterThink
    .replace(RE_DISCOVERY_CARDS, "")
    .replace(RE_HANDOFF, "")
    .replace(RE_ALT_HANDOFF, "")
    .replace(RE_CONFIRMATION_GATE, "")
    .replace(/<discovery_cards>[\s\S]*$/i, "")
    .replace(/(?<!`)<handoff_prompt>(?!`)[\s\S]*$/i, "")
    .trim();

  let mode: FrameOutputMode = "DISCOVERY_LONG";
  if (handoffPrompt !== null || RE_HANDOFF_OPEN.test(afterThink)) {
    mode = "BLUEPRINT_HANDOFF";
  } else if (cardsMatch || afterThink.includes("<discovery_cards>")) {
    mode = "DISCOVERY_SHORT";
  } else if (forcedCritique || RE_ASSERTIVE_REJECTION.test(afterThink)) {
    mode = "DESIGN_CRITIQUE";
  }

  return {
    think,
    bodyText: cleanBodyText,
    preamble,
    discoveryCards,
    handoffPrompt,
    handoffStreaming,
    mode,
  };
}

export function evaluateCompletion(
  meta: ValidationMeta,
  rawCompletion: string
): RewardBreakdown {
  const parsed = parseFrameResponse(rawCompletion);
  const mode = meta.mode ?? parsed.mode;
  const text = normalizeThinkPrefix(rawCompletion);
  const afterThink = text.replace(RE_THINK, "").trim();

  const passedRules: string[] = [];
  const failedRules: string[] = [];
  const repairDirectives: string[] = [];

  let formatAndHygiene = 0;
  let modeCompliance = 0;
  let blueprintLinter = 0;
  let penalties = 0;
  let modeMax = 0;
  let lintMax = 0;

  // 1. Format & Hygiene
  const hasThink = Boolean(parsed.think && parsed.think.length >= 20 && afterThink.length >= 20);
  const hasTurnHallucination = RE_TURN_HALLUCINATION.test(text);
  const hasCjkOrCyrillic = RE_CJK_CYRILLIC.test(text);
  const unclosedThink = text.includes("<think>") && !text.includes("</think>");
  const unclosedCards = text.includes("<discovery_cards>") && !text.includes("</discovery_cards>");
  const unclosedHandoff = text.includes("<handoff_prompt>") && !text.includes("</handoff_prompt>");
  const cleanEnding = !(unclosedThink || unclosedCards || unclosedHandoff || hasTurnHallucination);

  if (hasThink && cleanEnding) {
    formatAndHygiene += 1.0;
    passedRules.push("valid_think_and_clean_eos");
  } else {
    if (!hasThink) failedRules.push("missing_or_empty_think_block");
    if (!cleanEnding) {
      failedRules.push("unclosed_tag_or_dirty_eos");
      if (unclosedHandoff) {
        repairDirectives.push("Close the `<handoff_prompt>` block cleanly with `</handoff_prompt>`.");
      }
    }
  }

  if (hasTurnHallucination) {
    penalties -= 3.0;
    failedRules.push("turn_hallucination_penalty");
  } else {
    passedRules.push("no_turn_hallucination");
  }

  if (hasCjkOrCyrillic) {
    penalties -= 3.0;
    failedRules.push("cjk_or_cyrillic_leak_penalty");
  } else {
    passedRules.push("no_cjk_or_cyrillic_leak");
  }

  // 2. Mode Compliance
  if (mode === "DISCOVERY_SHORT") {
    modeMax = 3.5;
    const cardsMatch = RE_DISCOVERY_CARDS.exec(afterThink);
    if (afterThink.includes("<handoff_prompt>") || !cardsMatch) {
      penalties -= 2.5;
      failedRules.push("wrong_mode_missing_discovery_cards");
    } else {
      const rawJson = cardsMatch[1].trim();
      try {
        const parsedCards = JSON.parse(rawJson);
        const schemaCheck = validateDiscoveryCardsSchema(parsedCards);
        if (schemaCheck.valid) {
          modeCompliance += 2.5;
          passedRules.push("valid_discovery_cards_json_schema");
        } else {
          penalties -= 1.0;
          failedRules.push(`invalid_discovery_cards_json:${schemaCheck.reason}`);
        }
      } catch {
        penalties -= 1.0;
        failedRules.push("invalid_discovery_cards_json:SyntaxError");
      }

      if (!meta.allowRbac && RE_RBAC.test(rawJson)) {
        failedRules.push("premature_rbac_card");
      } else {
        modeCompliance += 1.0;
        passedRules.push("no_premature_rbac");
      }
    }
  } else if (mode === "DESIGN_CRITIQUE") {
    modeMax = 4.0;
    if (afterThink.includes("<discovery_cards>") || afterThink.includes("<handoff_prompt>")) {
      penalties -= 2.5;
      failedRules.push("wrong_mode_xml_in_critique");
    } else {
      const hasSycophancy = RE_SYCOPHANCY.test(afterThink);
      const hasRejection = RE_ASSERTIVE_REJECTION.test(afterThink);
      if (hasRejection && !hasSycophancy) {
        modeCompliance += 2.0;
        passedRules.push("assertive_non_sycophantic_rejection");
      } else {
        if (hasSycophancy) failedRules.push("sycophancy_detected");
        if (!hasRejection) failedRules.push("missing_assertive_rejection");
      }

      const metricsMatches = afterThink.match(RE_ENGINEERING_METRICS) ?? [];
      const uniqueMetrics = new Set(metricsMatches.map((m) => m.toLowerCase()));
      if (uniqueMetrics.size >= 2) {
        modeCompliance += 2.0;
        passedRules.push("concrete_engineering_metrics_cited");
      } else if (uniqueMetrics.size === 1) {
        modeCompliance += 1.0;
        failedRules.push("only_one_engineering_metric_cited");
      } else {
        failedRules.push("no_engineering_metrics_cited");
      }
    }
  } else if (mode === "BLUEPRINT_HANDOFF") {
    lintMax = 7.5;
    const closedMatches = Array.from(afterThink.matchAll(RE_HANDOFF));
    const match = closedMatches.length > 0 ? closedMatches[closedMatches.length - 1] : null;
    const body = match
      ? sanitizeHandoffArtifact(match[1])
      : sanitizeHandoffArtifact(parsed.handoffPrompt ?? "");
    if (!body) {
      failedRules.push("missing_or_unclosed_handoff_prompt");
      penalties -= 1.5;
      repairDirectives.push("Wrap the complete blueprint inside `<handoff_prompt>...</handoff_prompt>`.");
    } else {
      if (body.length >= 350) {
        blueprintLinter += 2.0;
        passedRules.push("complete_closed_handoff_prompt");
      } else {
        blueprintLinter += 0.5;
        failedRules.push("handoff_prompt_too_short");
        repairDirectives.push("Expand the `<handoff_prompt>` contract to a complete, production-ready specification (>= 350 chars).");
      }

      const hasMust = /\bMUST\b/.test(body);
      const hasMustNot = /\bMUST NOT\b/.test(body);
      const hasGwt = /\bGiven\b/.test(body) && /\bWhen\b/.test(body) && /\bThen\b/.test(body);

      if (hasMust && hasMustNot && hasGwt) {
        blueprintLinter += 2.0;
        passedRules.push("rfc2119_and_given_when_then");
      } else {
        if (!(hasMust && hasMustNot)) {
          failedRules.push("missing_rfc2119_must_and_must_not");
          repairDirectives.push("Add explicit RFC 2119 constraints using BOTH `MUST` and `MUST NOT`.");
        }
        if (!hasGwt) {
          failedRules.push("missing_given_when_then");
          repairDirectives.push("Add an Acceptance Criteria section using `Given` / `When` / `Then`.");
        }
        if (hasMust || hasGwt) {
          blueprintLinter += 0.75;
        }
      }

      const family = resolveModelFamily(meta.targetModel);
      const bodyNoCode = body.replace(RE_CODE_BLOCK, "");

      if (family === "google_gemini") {
        const hasTopConstraints = /^#\s+CRITICAL CONSTRAINTS\b/m.test(body.slice(0, 600));
        const hasSelfReflection = /^##\s+Self-Reflection Checklist\b/m.test(body);
        const hasXmlInside = RE_XML_SECTION_TAG.test(bodyNoCode);
        const hasCot = RE_COT_REQUEST.test(bodyNoCode);

        const checks: [boolean, string, string][] = [
          [hasTopConstraints, "gemini_top_critical_constraints", "Start `<handoff_prompt>` with `# CRITICAL CONSTRAINTS`."],
          [hasSelfReflection, "gemini_self_reflection_checklist", "End `<handoff_prompt>` with `## Self-Reflection Checklist`."],
          [!hasXmlInside, "gemini_zero_xml_tags", "Remove all XML section tags (`<context>`, `<constraints>`, etc.) inside `<handoff_prompt>`."],
          [!hasCot, "gemini_no_cot_request", "Remove any Chain-of-Thought extraction instructions."],
        ];
        let okCount = 0;
        for (const [ok, name, directive] of checks) {
          if (ok) {
            okCount += 1;
            passedRules.push(name);
          } else {
            failedRules.push(name);
            repairDirectives.push(directive);
          }
        }
        if (okCount === 4) blueprintLinter += 2.5;
        else if (okCount === 3) blueprintLinter += 1.25;
        else if (hasXmlInside) penalties -= 0.5;
      } else if (family === "openai_codex") {
        const hasIdentity = /^#\s+Identity\b/m.test(body);
        const hasContextXml = /<context>[\s\S]*?<\/context>/.test(body);
        const isAstra = meta.targetModel.toLowerCase().includes("astra");
        const hasRubric = /<ONE_SHOT_RUBRIC>[\s\S]*?<\/ONE_SHOT_RUBRIC>/.test(body);

        const checks: [boolean, string, string][] = [
          [hasIdentity, "openai_identity_header", "Start `<handoff_prompt>` with `# Identity`."],
          [hasContextXml, "openai_context_xml_block", "Include a `<context>...</context>` block."],
        ];
        if (isAstra) {
          checks.push([
            hasRubric,
            "openai_astra_one_shot_rubric",
            "Include `<ONE_SHOT_RUBRIC>...</ONE_SHOT_RUBRIC>` for OpenAI Astra.",
          ]);
        }
        let okCount = 0;
        for (const [ok, name, directive] of checks) {
          if (ok) {
            okCount += 1;
            passedRules.push(name);
          } else {
            failedRules.push(name);
            repairDirectives.push(directive);
          }
        }
        if (okCount === checks.length) blueprintLinter += 2.5;
        else if (okCount >= 1) blueprintLinter += 1.0;
      } else {
        // anthropic_claude_5
        const mdHeadings = body.match(/^##\s+\S+/gm) ?? [];
        const hasMdHeadings = mdHeadings.length >= 3;
        const hasXmlInside = RE_XML_SECTION_TAG.test(bodyNoCode);
        const hasCot = RE_COT_REQUEST.test(bodyNoCode);
        const hasBudgetLeak = RE_TOKEN_BUDGET_LEAK.test(bodyNoCode);

        const checks: [boolean, string, string][] = [
          [hasMdHeadings, "claude_clean_markdown_headings", "Use at least 3 clean Markdown `## ` section headings."],
          [!hasXmlInside, "claude_zero_xml_wrapping", "Remove all XML section tags inside `<handoff_prompt>`."],
          [!hasCot, "claude_no_cot_request", "Remove any Chain-of-Thought extraction instructions."],
          [!hasBudgetLeak, "claude_no_token_budget_leak", "Remove any token budget numbers inside `<handoff_prompt>`."],
        ];
        let okCount = 0;
        for (const [ok, name, directive] of checks) {
          if (ok) {
            okCount += 1;
            passedRules.push(name);
          } else {
            failedRules.push(name);
            repairDirectives.push(directive);
          }
        }
        if (okCount === 4) blueprintLinter += 2.5;
        else if (okCount === 3) blueprintLinter += 1.25;
      }

      const hasOklchOrApca = /\b(?:oklch|apca)\b/i.test(body);
      if (hasOklchOrApca) {
        blueprintLinter += 0.5;
        passedRules.push("blueprint_oklch_or_apca_tokens");
      } else {
        failedRules.push("missing_oklch_or_apca_tokens");
        repairDirectives.push("Specify explicit `oklch(L C H)` color tokens and `APCA Lc` contrast targets.");
      }

      const uiSignals = [
        /\b(?:loading|skeleton)\b/i.test(body),
        /\bempty\b/i.test(body),
        /\berror\b/i.test(body),
        /\b(?:overflow|min-w-0|tabular-nums)\b/i.test(body),
      ];
      if (uiSignals.filter(Boolean).length >= 2) {
        blueprintLinter += 0.5;
        passedRules.push("blueprint_ui_states_and_overflow");
      } else {
        failedRules.push("missing_ui_states_or_overflow");
        repairDirectives.push("Specify `loading` skeleton, `empty`, `error`, and `overflow` (`min-w-0`, `tabular-nums`) handling.");
      }

      // Deep Blueprint (A-Z) extra checks
      if (meta.deepBlueprint) {
        const hasArrowNav =
          /ArrowUp/i.test(body) && /ArrowDown/i.test(body);
        if (hasArrowNav) {
          passedRules.push("deep_blueprint_list_arrow_navigation");
        } else {
          failedRules.push("missing_list_arrow_navigation");
          repairDirectives.push(
            "Explicitly specify `ArrowUp` / `ArrowDown` + `Enter` keyboard navigation on main data lists/tables."
          );
        }
      }

      // Stack alignment check
      if (meta.stack === "react-ts-tailwind") {
        if (/\bReact\b/i.test(body) && /\bTypeScript|TS\b/i.test(body)) {
          passedRules.push("stack_react_ts_aligned");
        } else {
          failedRules.push("missing_react_ts_stack");
          repairDirectives.push("Specify modular React 19 + TypeScript + Tailwind CSS component architecture.");
        }
      } else if (meta.stack === "nextjs-app-router") {
        if (/Next\.js/i.test(body)) {
          passedRules.push("stack_nextjs_aligned");
        } else {
          failedRules.push("missing_nextjs_stack");
          repairDirectives.push("Specify Next.js App Router architecture and Server/Client boundaries.");
        }
      }
    }
  }

  const totalPos = formatAndHygiene + modeCompliance + blueprintLinter;
  const total = totalPos + penalties;
  const maxPossible = 1.0 + modeMax + lintMax;
  const rawPct = maxPossible > 0 ? (total / maxPossible) * 100 : 0;
  const scorePct = Math.max(0, Math.min(100, Math.round(rawPct)));

  return {
    formatAndHygiene,
    modeCompliance,
    blueprintLinter,
    penalties,
    total,
    maxPossible,
    scorePct,
    hasCjkOrCyrillic,
    hasTurnHallucination,
    passedRules,
    failedRules,
    repairDirectives,
  };
}
