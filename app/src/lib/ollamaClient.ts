import { QUANT_PROFILES, type QuantProfileId } from "./models";
import { evaluateCompletion, parseFrameResponse, type RewardBreakdown } from "./rewardEngine";
import { buildScaffoldSystemMessage, type ScaffoldConfig } from "./scaffoldInjector";

export interface OllamaMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface ChatChunkPayload {
  requestId: string;
  thinking?: string | null;
  content?: string | null;
  done: boolean;
  error?: string | null;
}

function isTauriEnv(): boolean {
  return typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
}

/**
 * Combines Ollama's separated `message.thinking` and `message.content` streams
 * (used by Qwen 3 / Qwen 3.5 thinking models) into the unified `<think>...</think>\n...`
 * format expected by Frame's parser & reward engine.
 */
function combineThinkingAndContent(thinkingAcc: string, contentAcc: string): string {
  if (!thinkingAcc) return contentAcc;
  if (contentAcc.trimStart().startsWith("<think>")) return contentAcc;
  if (contentAcc.length > 0) {
    return `<think>\n${thinkingAcc}\n</think>\n${contentAcc}`;
  }
  return `<think>\n${thinkingAcc}`;
}

async function streamViaTauri(params: {
  modelTag: string;
  messages: OllamaMessage[];
  numCtx: number;
  temperature: number;
  think?: boolean;
  signal?: AbortSignal;
  onToken: (accumulated: string) => void;
}): Promise<string> {
  const { invoke } = await import("@tauri-apps/api/core");
  const { listen } = await import("@tauri-apps/api/event");

  const requestId = crypto.randomUUID();
  let thinkingAcc = "";
  let contentAcc = "";
  let aborted = false;

  const onAbort = () => {
    aborted = true;
  };
  params.signal?.addEventListener("abort", onAbort, { once: true });

  const unlisten = await listen<ChatChunkPayload>("ollama-chat-chunk", (event) => {
    const payload = event.payload;
    if (payload.requestId !== requestId || aborted) return;
    if (payload.thinking) thinkingAcc += payload.thinking;
    if (payload.content) contentAcc += payload.content;
    if (payload.thinking || payload.content) {
      params.onToken(combineThinkingAndContent(thinkingAcc, contentAcc));
    }
  });

  try {
    await invoke("ollama_chat_stream", {
      requestId,
      model: params.modelTag,
      messages: params.messages,
      numCtx: params.numCtx,
      temperature: params.temperature,
      think: params.think,
    });
  } finally {
    unlisten();
    params.signal?.removeEventListener("abort", onAbort);
  }

  if (aborted) {
    throw new DOMException("Aborted", "AbortError");
  }

  return combineThinkingAndContent(thinkingAcc, contentAcc);
}

async function streamViaHttp(params: {
  modelTag: string;
  messages: OllamaMessage[];
  numCtx: number;
  temperature: number;
  think?: boolean;
  signal?: AbortSignal;
  onToken: (accumulated: string) => void;
}): Promise<string> {
  const payload: Record<string, unknown> = {
    model: params.modelTag,
    stream: true,
    options: {
      num_ctx: params.numCtx,
      temperature: params.temperature,
    },
    messages: params.messages,
  };
  if (typeof params.think === "boolean") {
    payload.think = params.think;
  }
  const body = JSON.stringify(payload);

  // In Vite dev preview, use same-origin proxy `/ollama/api/chat` to avoid CORS `Failed to fetch`
  const endpoints = ["/ollama/api/chat", "http://127.0.0.1:11434/api/chat"];
  let response: Response | null = null;
  let lastError: unknown = null;

  for (const url of endpoints) {
    try {
      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: params.signal,
        body,
      });
      if (resp.ok && resp.body) {
        response = resp;
        break;
      }
      if (resp.status !== 404) {
        throw new Error(`Ollama API error (${resp.status})`);
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") throw err;
      lastError = err;
    }
  }

  if (!response || !response.body) {
    throw lastError instanceof Error
      ? new Error(`Cannot connect to Ollama (${lastError.message}). Make sure Ollama is running.`)
      : new Error("Cannot connect to local Ollama at http://127.0.0.1:11434");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let thinkingAcc = "";
  let contentAcc = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      try {
        const chunk = JSON.parse(trimmed) as {
          message?: { thinking?: string; content?: string };
          done?: boolean;
        };
        if (chunk.message?.thinking) thinkingAcc += chunk.message.thinking;
        if (chunk.message?.content) contentAcc += chunk.message.content;
        if (chunk.message?.thinking || chunk.message?.content) {
          params.onToken(combineThinkingAndContent(thinkingAcc, contentAcc));
        }
      } catch {
        // Ignore partial chunk
      }
    }
  }

  return combineThinkingAndContent(thinkingAcc, contentAcc);
}

export async function streamOllamaChat(params: {
  modelTag?: string;
  messages: OllamaMessage[];
  scaffold: ScaffoldConfig;
  quant: QuantProfileId;
  signal?: AbortSignal;
  onToken: (accumulated: string) => void;
}): Promise<string> {
  const quantProfile = QUANT_PROFILES[params.quant];
  const systemMessage: OllamaMessage = {
    role: "system",
    content: buildScaffoldSystemMessage(params.scaffold),
  };

  const fullMessages = [systemMessage, ...params.messages];
  const modelTag = params.modelTag || "frame-1-preview-4b";

  if (isTauriEnv()) {
    return streamViaTauri({
      modelTag,
      messages: fullMessages,
      numCtx: quantProfile.numCtx,
      temperature: 0.2,
      signal: params.signal,
      onToken: params.onToken,
    });
  }

  return streamViaHttp({
    modelTag,
    messages: fullMessages,
    numCtx: quantProfile.numCtx,
    temperature: 0.2,
    signal: params.signal,
    onToken: params.onToken,
  });
}

/**
 * Generates a concise 2-4 word chat title locally (instant fallback) and optionally
 * refines it from the compiled blueprint or a fast 1-shot Ollama title call.
 */
const TRAILING_STOPWORDS = new Set([
  "a",
  "an",
  "and",
  "by",
  "dla",
  "do",
  "for",
  "i",
  "in",
  "na",
  "o",
  "of",
  "on",
  "or",
  "oraz",
  "the",
  "to",
  "u",
  "w",
  "with",
  "z",
  "ze",
]);

export function deriveQuickTitle(prompt: string): string {
  const cleaned = prompt
    .replace(/[`*_#<>[\]()]/g, " ")
    .replace(
      /^(?:please\s+|can you\s+|i want to\s+|help me\s+|let's\s+)?(?:design|build|create|architect|make|critique|audit|review|zaprojektuj|stwórz|zbuduj|zrób|napisz|oceń|skrytykuj|chcę zrobić|chce zrobic)\s+(?:me\s+|mi\s+)?(?:a\s+|an\s+|the\s+|nową\s+|nowy\s+|aplikację\s+|aplikacje\s+|stronę\s+|strone\s+)?/i,
      ""
    )
    .replace(/\s+/g, " ")
    .trim();

  const words = cleaned
    .split(" ")
    .map((w) => w.replace(/[.,:;!?]+$/, ""))
    .filter((w) => w.length > 0)
    .slice(0, 4);

  while (words.length > 1 && TRAILING_STOPWORDS.has(words[words.length - 1].toLowerCase())) {
    words.pop();
  }

  if (words.length === 0) return "New Specification";

  return words
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

const INVALID_TITLE_RE =
  /\b(thinking|process|reasoning|thought|analyze|analysis|chain of thought|step\s*\d|request|untitled|handoff|prompt)\b/i;

export async function generateSmartTitle(params: {
  prompt: string;
  modelTag?: string;
}): Promise<string | null> {
  const modelTag = params.modelTag || "frame-1-preview-4b";
  const messages: OllamaMessage[] = [
    {
      role: "system",
      content:
        "Return ONLY a concise 2 to 4 word product title summarizing the user's request. Same language as the user. No quotes, no markdown, no punctuation, no explanation.",
    },
    {
      role: "user",
      content: params.prompt.slice(0, 320),
    },
  ];

  try {
    let raw = "";
    if (isTauriEnv()) {
      raw = await streamViaTauri({
        modelTag,
        messages,
        numCtx: 1024,
        temperature: 0.1,
        think: false,
        onToken: () => {},
      });
    } else {
      raw = await streamViaHttp({
        modelTag,
        messages,
        numCtx: 1024,
        temperature: 0.1,
        think: false,
        onToken: () => {},
      });
    }

    // Strip both closed <think>...</think> and any unclosed <think>... block completely
    const withoutThink = raw
      .replace(/<think>[\s\S]*?<\/think>/gi, "")
      .replace(/<think>[\s\S]*$/gi, "")
      .replace(/<\/?[^>]+>/g, "")
      .replace(/^thinking\s+process\s*:?[\s\S]*$/gim, "")
      .replace(/["'`*#]/g, "");

    const candidate = withoutThink
      .split("\n")
      .map((l) => l.trim())
      .find((l) => l.length >= 2 && !INVALID_TITLE_RE.test(l));

    if (!candidate) return null;
    const short = candidate
      .split(/\s+/)
      .slice(0, 4)
      .join(" ")
      .replace(/[.:;!?]+$/, "")
      .trim();

    if (short.length < 2 || short.length > 44 || INVALID_TITLE_RE.test(short)) {
      return null;
    }
    return short;
  } catch {
    return null;
  }
}

export async function selfRepairHandoff(params: {
  modelTag?: string;
  originalCompletion: string;
  scaffold: ScaffoldConfig;
  quant: QuantProfileId;
  signal?: AbortSignal;
}): Promise<{ repairedCompletion: string; breakdown: RewardBreakdown }> {
  const initialBreakdown = evaluateCompletion(
    {
      mode: "BLUEPRINT_HANDOFF",
      targetModel: params.scaffold.targetModel,
      stack: params.scaffold.stack,
      deepBlueprint: params.scaffold.deepBlueprint,
    },
    params.originalCompletion
  );

  if (initialBreakdown.repairDirectives.length === 0) {
    return {
      repairedCompletion: params.originalCompletion,
      breakdown: initialBreakdown,
    };
  }

  const parsed = parseFrameResponse(params.originalCompletion);
  const repairPrompt = [
    "Repair ONLY the missing contract requirements in the specification below.",
    "Preserve all existing architectural decisions, OKLCH tokens, and sections.",
    "Output the repaired specification wrapped strictly in <handoff_prompt> and </handoff_prompt>.",
    "NEVER include a confirmation gate or ask the coding agent to confirm before building.",
    "",
    "Missing requirements to fix:",
    ...initialBreakdown.repairDirectives.map((d) => `- ${d}`),
    "",
    "Current specification:",
    "```markdown",
    parsed.handoffPrompt ?? parsed.bodyText,
    "```",
  ].join("\n");

  let repairedText = "";
  try {
    repairedText = await streamOllamaChat({
      modelTag: params.modelTag,
      messages: [{ role: "user", content: repairPrompt }],
      scaffold: params.scaffold,
      quant: params.quant,
      signal: params.signal,
      onToken: () => {},
    });
  } catch {
    return {
      repairedCompletion: params.originalCompletion,
      breakdown: initialBreakdown,
    };
  }

  const repairedBreakdown = evaluateCompletion(
    {
      mode: "BLUEPRINT_HANDOFF",
      targetModel: params.scaffold.targetModel,
      stack: params.scaffold.stack,
      deepBlueprint: params.scaffold.deepBlueprint,
    },
    repairedText
  );

  if (repairedBreakdown.scorePct >= initialBreakdown.scorePct) {
    return {
      repairedCompletion: repairedText,
      breakdown: repairedBreakdown,
    };
  }

  return {
    repairedCompletion: params.originalCompletion,
    breakdown: initialBreakdown,
  };
}
