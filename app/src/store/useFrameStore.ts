import { create } from "zustand";
import { pickRandomGreetingIndex } from "@/lib/greetings";
import type { QuantProfileId, TargetModelName, TechStackId } from "@/lib/models";
import { selfRepairHandoff, streamOllamaChat, type OllamaMessage } from "@/lib/ollamaClient";
import {
  evaluateCompletion,
  parseFrameResponse,
  type ParsedFrameResponse,
  type RewardBreakdown,
} from "@/lib/rewardEngine";

export type ThemeMode = "light" | "dark";

export interface QuantRecommendation {
  quant: QuantProfileId;
  numCtx: number;
  reason: string;
}

export interface HardwareProfile {
  cpuName: string;
  cpuCores: number;
  totalRamGb: number;
  availableRamGb: number;
  gpuName: string;
  gpuVendor: string;
  vramTotalGb: number | null;
  vramFreeGb: number | null;
  isAppleSilicon: boolean;
  ollamaInstalled: boolean;
  ollamaPath: string | null;
  ollamaRunning: boolean;
  modelInstalled: boolean;
  installedModels: string[];
  recommended: QuantRecommendation;
}

export interface SetupProgress {
  stage: string;
  message: string;
  progress: number;
}

export interface StudioMessage {
  id: string;
  role: "user" | "assistant";
  rawContent: string;
  createdAt: number;
  parsed?: ParsedFrameResponse;
  breakdown?: RewardBreakdown;
  thinkDurationMs?: number;
  isStreaming?: boolean;
  isRefining?: boolean;
  error?: string;
}

export interface StudioProject {
  id: string;
  name: string;
  description: string;
  createdAt: number;
}

export interface StudioSession {
  id: string;
  projectId: string | null;
  title: string;
  updatedAt: number;
  targetModel: TargetModelName;
  stack: TechStackId;
  messages: StudioMessage[];
}

interface FrameState {
  theme: ThemeMode;
  view: "onboarding" | "studio";
  sidebarOpen: boolean;
  greetingIndex: number;

  hardware: HardwareProfile | null;
  isScanningHardware: boolean;
  hardwareError: string | null;
  selectedQuant: QuantProfileId;
  ggufDir: string;
  isInitializingModel: boolean;
  setupProgress: SetupProgress | null;
  setupError: string | null;

  targetModel: TargetModelName;
  stack: TechStackId;
  deepBlueprint: boolean;
  critiqueMode: boolean;
  commandPaletteOpen: boolean;

  projects: StudioProject[];
  activeProjectId: string | null;
  sessions: StudioSession[];
  activeSessionId: string;

  isGenerating: boolean;
  isRefining: boolean;
  abortController: AbortController | null;

  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setView: (view: "onboarding" | "studio") => void;
  toggleSidebar: () => void;
  rotateGreeting: () => void;
  setSelectedQuant: (quant: QuantProfileId) => void;
  setGgufDir: (dir: string) => void;
  setTargetModel: (model: TargetModelName) => void;
  setStack: (stack: TechStackId) => void;
  setDeepBlueprint: (enabled: boolean) => void;
  setCritiqueMode: (enabled: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  toggleCommandPalette: () => void;

  createProject: (name: string, description?: string) => void;
  selectProject: (projectId: string | null) => void;
  deleteProject: (projectId: string) => void;

  scanHardware: () => Promise<void>;
  initializeModel: () => Promise<void>;
  openOllamaInstaller: () => Promise<void>;
  sendPrompt: (content: string) => Promise<void>;
  stopGeneration: () => void;
  newSession: (projectId?: string | null) => void;
  selectSession: (id: string) => void;
  renameSession: (id: string, title: string) => void;
  deleteSession: (id: string) => void;
}

const DEFAULT_GGUF_DIR = "D:\\Projects\\Frame\\artifacts_v2\\gguf\\frame-1-preview-4b";

function createEmptySession(
  targetModel: TargetModelName = "Claude Sonnet 5.5",
  stack: TechStackId = "react-ts-tailwind",
  projectId: string | null = null
): StudioSession {
  return {
    id: crypto.randomUUID(),
    projectId,
    title: "Untitled Spec",
    updatedAt: Date.now(),
    targetModel,
    stack,
    messages: [],
  };
}

function isTauriRuntime(): boolean {
  return typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
}

async function checkOllamaHttpFallback(): Promise<{
  running: boolean;
  modelInstalled: boolean;
  models: string[];
}> {
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 2000);
    const resp = await fetch("http://127.0.0.1:11434/api/tags", {
      signal: controller.signal,
    });
    window.clearTimeout(timer);
    if (!resp.ok) return { running: false, modelInstalled: false, models: [] };
    const data = (await resp.json()) as { models?: Array<{ name: string }> };
    const models = (data.models ?? []).map((m) => m.name);
    const modelInstalled = models.some((m) => m.startsWith("frame-1-preview-4b"));
    return { running: true, modelInstalled, models };
  } catch {
    return { running: false, modelInstalled: false, models: [] };
  }
}

const defaultProject: StudioProject = {
  id: "proj-core",
  name: "Core Product",
  description: "Design system, primary workspace flows, and desktop surfaces",
  createdAt: Date.now(),
};

const initialSession = createEmptySession("Claude Sonnet 5.5", "react-ts-tailwind", null);

export const useFrameStore = create<FrameState>((set, get) => ({
  theme: "light",
  view: "onboarding",
  sidebarOpen: true,
  greetingIndex: pickRandomGreetingIndex(),

  hardware: null,
  isScanningHardware: false,
  hardwareError: null,
  selectedQuant: "Q5_K_M",
  ggufDir: DEFAULT_GGUF_DIR,
  isInitializingModel: false,
  setupProgress: null,
  setupError: null,

  targetModel: "Claude Sonnet 5.5",
  stack: "react-ts-tailwind",
  deepBlueprint: false,
  critiqueMode: false,
  commandPaletteOpen: false,

  projects: [defaultProject],
  activeProjectId: null,
  sessions: [initialSession],
  activeSessionId: initialSession.id,

  isGenerating: false,
  isRefining: false,
  abortController: null,

  setTheme: (theme) => set({ theme }),
  toggleTheme: () => set((s) => ({ theme: s.theme === "light" ? "dark" : "light" })),
  setView: (view) => set({ view }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  rotateGreeting: () =>
    set((s) => ({ greetingIndex: pickRandomGreetingIndex(s.greetingIndex) })),
  setSelectedQuant: (selectedQuant) => set({ selectedQuant }),
  setGgufDir: (ggufDir) => set({ ggufDir }),
  setTargetModel: (targetModel) =>
    set((s) => ({
      targetModel,
      sessions: s.sessions.map((sess) =>
        sess.id === s.activeSessionId ? { ...sess, targetModel } : sess
      ),
    })),
  setStack: (stack) =>
    set((s) => ({
      stack,
      sessions: s.sessions.map((sess) =>
        sess.id === s.activeSessionId ? { ...sess, stack } : sess
      ),
    })),
  setDeepBlueprint: (deepBlueprint) => set({ deepBlueprint }),
  setCritiqueMode: (critiqueMode) => set({ critiqueMode }),
  setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen }),
  toggleCommandPalette: () =>
    set((s) => ({ commandPaletteOpen: !s.commandPaletteOpen })),

  createProject: (name: string, description = "") => {
    const clean = name.trim();
    if (!clean) return;
    const project: StudioProject = {
      id: crypto.randomUUID(),
      name: clean,
      description: description.trim(),
      createdAt: Date.now(),
    };
    const { targetModel, stack, greetingIndex } = get();
    const fresh = createEmptySession(targetModel, stack, project.id);
    set((s) => ({
      projects: [project, ...s.projects],
      activeProjectId: project.id,
      sessions: [fresh, ...s.sessions],
      activeSessionId: fresh.id,
      greetingIndex: pickRandomGreetingIndex(greetingIndex),
    }));
  },

  selectProject: (projectId: string | null) => {
    const { sessions, targetModel, stack, greetingIndex } = get();
    if (projectId === null) {
      set({ activeProjectId: null });
      return;
    }
    const matching = sessions.find((s) => s.projectId === projectId);
    if (matching) {
      set({
        activeProjectId: projectId,
        activeSessionId: matching.id,
        targetModel: matching.targetModel,
        stack: matching.stack,
      });
    } else {
      const fresh = createEmptySession(targetModel, stack, projectId);
      set((s) => ({
        activeProjectId: projectId,
        sessions: [fresh, ...s.sessions],
        activeSessionId: fresh.id,
        greetingIndex: pickRandomGreetingIndex(greetingIndex),
      }));
    }
  },

  deleteProject: (projectId: string) => {
    set((s) => ({
      projects: s.projects.filter((p) => p.id !== projectId),
      activeProjectId: s.activeProjectId === projectId ? null : s.activeProjectId,
      sessions: s.sessions.map((sess) =>
        sess.projectId === projectId ? { ...sess, projectId: null } : sess
      ),
    }));
  },

  scanHardware: async () => {
    set({ isScanningHardware: true, hardwareError: null });
    try {
      if (isTauriRuntime()) {
        const { invoke } = await import("@tauri-apps/api/core");
        const profile = await invoke<HardwareProfile>("scan_hardware");
        set({
          hardware: profile,
          selectedQuant: profile.recommended.quant,
          isScanningHardware: false,
        });
      } else {
        const fallback = await checkOllamaHttpFallback();
        set({
          hardware: {
            cpuName: "Browser Preview",
            cpuCores: navigator.hardwareConcurrency || 8,
            totalRamGb: 16,
            availableRamGb: 8,
            gpuName: "WebView Renderer",
            gpuVendor: "Unknown",
            vramTotalGb: 8,
            vramFreeGb: 6,
            isAppleSilicon: false,
            ollamaInstalled: fallback.running,
            ollamaPath: null,
            ollamaRunning: fallback.running,
            modelInstalled: fallback.modelInstalled,
            installedModels: fallback.models,
            recommended: {
              quant: "Q5_K_M",
              numCtx: 4096,
              reason: "6–10 GB VRAM tier",
            },
          },
          selectedQuant: "Q5_K_M",
          isScanningHardware: false,
        });
      }
    } catch (err) {
      set({
        isScanningHardware: false,
        hardwareError: err instanceof Error ? err.message : String(err),
      });
    }
  },

  initializeModel: async () => {
    const { selectedQuant, ggufDir } = get();
    set({
      isInitializingModel: true,
      setupError: null,
      setupProgress: {
        stage: "starting",
        message: "Preparing Frame 1 Preview 4B…",
        progress: 8,
      },
    });

    if (!isTauriRuntime()) {
      const check = await checkOllamaHttpFallback();
      if (check.running && check.modelInstalled) {
        set({
          isInitializingModel: false,
          setupProgress: { stage: "ready", message: "Connected to Ollama.", progress: 100 },
          view: "studio",
        });
        return;
      }
      set({
        isInitializingModel: false,
        setupError:
          "Run Frame Desktop natively (`npm run tauri dev`) to download from GitHub Releases or register local GGUF weights.",
      });
      return;
    }

    let unlisten: (() => void) | undefined;
    try {
      const { invoke } = await import("@tauri-apps/api/core");
      const { listen } = await import("@tauri-apps/api/event");

      unlisten = await listen<SetupProgress>("ollama-setup-progress", (event) => {
        set({ setupProgress: event.payload });
      });

      await invoke("setup_ollama_model", {
        quant: selectedQuant,
        ggufDir,
      });

      await get().scanHardware();
      set({
        isInitializingModel: false,
        view: "studio",
      });
    } catch (err) {
      set({
        isInitializingModel: false,
        setupError: err instanceof Error ? err.message : String(err),
      });
    } finally {
      if (unlisten) unlisten();
    }
  },

  openOllamaInstaller: async () => {
    if (isTauriRuntime()) {
      const { invoke } = await import("@tauri-apps/api/core");
      await invoke("open_ollama_installer");
    } else {
      window.open("https://ollama.com/download", "_blank", "noopener,noreferrer");
    }
  },

  sendPrompt: async (content: string) => {
    const trimmed = content.trim();
    if (!trimmed || get().isGenerating) return;

    const state = get();
    const activeSession =
      state.sessions.find((s) => s.id === state.activeSessionId) ?? state.sessions[0];
    if (!activeSession) return;

    const sessionId = activeSession.id;
    const isFirstMessage = activeSession.messages.length === 0;
    const derivedTitle = isFirstMessage
      ? trimmed.slice(0, 40) + (trimmed.length > 40 ? "…" : "")
      : activeSession.title;

    const activeProject = activeSession.projectId
      ? state.projects.find((p) => p.id === activeSession.projectId)
      : undefined;

    const userMsg: StudioMessage = {
      id: crypto.randomUUID(),
      role: "user",
      rawContent: trimmed,
      createdAt: Date.now(),
    };

    const assistantId = crypto.randomUUID();
    const assistantMsg: StudioMessage = {
      id: assistantId,
      role: "assistant",
      rawContent: "",
      createdAt: Date.now(),
      isStreaming: true,
    };

    const controller = new AbortController();
    const startTime = performance.now();

    const history: OllamaMessage[] = [...activeSession.messages, userMsg].map((m) => ({
      role: m.role,
      content: m.rawContent,
    }));

    const scaffold = {
      targetModel: state.targetModel,
      stack: state.stack,
      deepBlueprint: state.deepBlueprint,
      critiqueMode: state.critiqueMode,
      projectName: activeProject?.name,
      projectContext: activeProject?.description,
    };

    const updateSessionMessages = (
      updater: (msgs: StudioMessage[]) => StudioMessage[],
      newTitle?: string
    ) => {
      set((s) => ({
        sessions: s.sessions.map((sess) =>
          sess.id === sessionId
            ? {
                ...sess,
                title: newTitle ?? sess.title,
                updatedAt: Date.now(),
                messages: updater(sess.messages),
              }
            : sess
        ),
      }));
    };

    updateSessionMessages((msgs) => [...msgs, userMsg, assistantMsg], derivedTitle);
    set({
      isGenerating: true,
      isRefining: false,
      abortController: controller,
    });

    try {
      let thinkEndTime: number | null = null;

      const finalRaw = await streamOllamaChat({
        messages: history,
        scaffold,
        quant: state.selectedQuant,
        signal: controller.signal,
        onToken: (accumulated) => {
          if (thinkEndTime === null && accumulated.includes("</think>")) {
            thinkEndTime = performance.now();
          }
          const parsed = parseFrameResponse(accumulated, scaffold.critiqueMode);
          updateSessionMessages((msgs) =>
            msgs.map((m) =>
              m.id === assistantId
                ? {
                    ...m,
                    rawContent: accumulated,
                    parsed,
                    thinkDurationMs:
                      thinkEndTime !== null ? Math.round(thinkEndTime - startTime) : undefined,
                  }
                : m
            )
          );
        },
      });

      let parsed = parseFrameResponse(finalRaw, scaffold.critiqueMode);
      let breakdown = evaluateCompletion(
        {
          mode: parsed.mode,
          targetModel: scaffold.targetModel,
          stack: scaffold.stack,
          deepBlueprint: scaffold.deepBlueprint,
        },
        finalRaw
      );
      let effectiveRaw = finalRaw;

      if (parsed.mode === "BLUEPRINT_HANDOFF" && breakdown.repairDirectives.length > 0) {
        set({ isRefining: true });
        updateSessionMessages((msgs) =>
          msgs.map((m) =>
            m.id === assistantId ? { ...m, isStreaming: false, isRefining: true } : m
          )
        );

        const repaired = await selfRepairHandoff({
          originalCompletion: finalRaw,
          scaffold,
          quant: state.selectedQuant,
          signal: controller.signal,
        });

        effectiveRaw = repaired.repairedCompletion;
        parsed = parseFrameResponse(effectiveRaw, scaffold.critiqueMode);
        breakdown = repaired.breakdown;
      }

      const finalDuration =
        thinkEndTime !== null
          ? Math.round(thinkEndTime - startTime)
          : Math.round(performance.now() - startTime);

      updateSessionMessages((msgs) =>
        msgs.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                rawContent: effectiveRaw,
                parsed,
                breakdown,
                thinkDurationMs: m.thinkDurationMs ?? finalDuration,
                isStreaming: false,
                isRefining: false,
              }
            : m
        )
      );
      set({
        isGenerating: false,
        isRefining: false,
        abortController: null,
      });
    } catch (err) {
      const isAbort = err instanceof DOMException && err.name === "AbortError";
      updateSessionMessages((msgs) =>
        msgs.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                isStreaming: false,
                isRefining: false,
                error: isAbort
                  ? undefined
                  : err instanceof Error
                    ? err.message
                    : "Unable to connect to Ollama at http://127.0.0.1:11434",
              }
            : m
        )
      );
      set({
        isGenerating: false,
        isRefining: false,
        abortController: null,
      });
    }
  },

  stopGeneration: () => {
    const controller = get().abortController;
    if (controller) controller.abort();
    set({ isGenerating: false, isRefining: false, abortController: null });
  },

  newSession: (explicitProjectId) => {
    const { abortController, targetModel, stack, activeProjectId, greetingIndex } = get();
    if (abortController) abortController.abort();
    const targetProjectId =
      explicitProjectId !== undefined ? explicitProjectId : activeProjectId;
    const fresh = createEmptySession(targetModel, stack, targetProjectId);
    set((s) => ({
      sessions: [fresh, ...s.sessions],
      activeSessionId: fresh.id,
      greetingIndex: pickRandomGreetingIndex(greetingIndex),
      isGenerating: false,
      isRefining: false,
      abortController: null,
    }));
  },

  selectSession: (id: string) => {
    const { abortController, sessions } = get();
    if (abortController) abortController.abort();
    const found = sessions.find((s) => s.id === id);
    if (!found) return;
    set({
      activeSessionId: found.id,
      activeProjectId: found.projectId,
      targetModel: found.targetModel,
      stack: found.stack,
      isGenerating: false,
      isRefining: false,
      abortController: null,
    });
  },

  renameSession: (id: string, title: string) => {
    const clean = title.trim();
    if (!clean) return;
    set((s) => ({
      sessions: s.sessions.map((sess) =>
        sess.id === id ? { ...sess, title: clean, updatedAt: Date.now() } : sess
      ),
    }));
  },

  deleteSession: (id: string) => {
    const { sessions, activeSessionId, targetModel, stack, activeProjectId } = get();
    const remaining = sessions.filter((s) => s.id !== id);
    if (remaining.length === 0) {
      const fresh = createEmptySession(targetModel, stack, activeProjectId);
      set({ sessions: [fresh], activeSessionId: fresh.id });
      return;
    }
    const nextActive =
      activeSessionId === id ? remaining[0].id : activeSessionId;
    set({ sessions: remaining, activeSessionId: nextActive });
  },
}));
