import { QUANT_PROFILES, type QuantProfileId } from "./models";
import { evaluateCompletion, parseFrameResponse, type RewardBreakdown } from "./rewardEngine";
import { buildScaffoldSystemMessage, type ScaffoldConfig } from "./scaffoldInjector";

export interface OllamaMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

const OLLAMA_CHAT_URL = "http://127.0.0.1:11434/api/chat";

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

  const response = await fetch(OLLAMA_CHAT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: params.signal,
    body: JSON.stringify({
      model: params.modelTag || "frame-1-preview-4b",
      stream: true,
      options: {
        num_ctx: quantProfile.numCtx,
        temperature: 0.2,
      },
      messages: [systemMessage, ...params.messages],
    }),
  });

  if (!response.ok || !response.body) {
    throw new Error(`Ollama API error (${response.status})`);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let accumulated = "";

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
          message?: { content?: string };
          done?: boolean;
        };
        if (chunk.message?.content) {
          accumulated += chunk.message.content;
          params.onToken(accumulated);
        }
      } catch {
        // Ignore partial JSON line
      }
    }
  }

  return accumulated;
}

/**
 * Silent 1-Step Self-Repair:
 * When rewardEngine detects missing rules in a BLUEPRINT_HANDOFF response,
 * sends a focused, single-turn repair request to `frame-1-preview-4b` for ONLY
 * the missing directives before final card rendering.
 */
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
    "Repair ONLY the missing contract requirements in the `<handoff_prompt>` below.",
    "Preserve all existing architectural decisions, OKLCH tokens, and sections.",
    "Return `<think>...</think>` followed by the same preamble and the repaired `<handoff_prompt>...</handoff_prompt>`.",
    "",
    "Missing requirements to fix:",
    ...initialBreakdown.repairDirectives.map((d) => `- ${d}`),
    "",
    "Current `<handoff_prompt>`:",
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
