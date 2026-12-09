import { create } from "zustand";
import { persist } from "zustand/middleware";
import { pickRandomGreetingIndex } from "@/lib/greetings";
import type { QuantProfileId, TargetModelName, TechStackId } from "@/lib/models";
import {
  deriveQuickTitle,
  generateSmartTitle,
  selfRepairHandoff,
  streamOllamaChat,
  type OllamaMessage,
} from "@/lib/ollamaClient";
import {
  evaluateCompletion,
  parseFrameResponse,
  sanitizeHandoffArtifact,
  type ParsedFrameResponse,
  type RewardBreakdown,
} from "@/lib/rewardEngine";

export type ThemeMode = "light" | "dark";

export type OnboardingStage =
  | "checking"
  | "installing_ollama"
  | "choose_model"
  | "installing_model"
  | "error";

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

export interface ProgressEvent {
  stage: string;
  message: string;
  progress: number;
  downloadedMb?: number | null;
  totalMb?: number | null;
}

export interface QuantAsset {
  quant: QuantProfileId;
  numCtx: number;
  sizeBytes: number;
  ggufFilename: string;
  modelfileFilename: string;
  ggufUrl: string;
  modelfileUrl: string;
}

export interface ModelManifestEntry {
  id: string;
  displayName: string;
  version: string;
  isPreview: boolean;
  ollamaTag: string;
  releaseNotes?: string | null;
  quants: Record<string, QuantAsset>;
}

export interface InstalledModelRecord {
  modelId: string;
  displayName: string;
  version: string;
  quant: string;
  ollamaTag: string;
}

export interface ModelStatusReport {
  visibleModels: ModelManifestEntry[];
  activeModel: ModelManifestEntry | null;
  installed: InstalledModelRecord | null;
  installedOllamaTags: string[];
  updateAvailable: boolean;
  latestVersion: string | null;
}

export interface AppUpdateStatus {
  checking: boolean;
  available: boolean;
  version: string | null;
  installing: boolean;
  progress: number;
  error: string | null;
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
  onboardingStage: OnboardingStage;
  sidebarOpen: boolean;
  greetingIndex: number;

  hardware: HardwareProfile | null;
  selectedQuant: QuantProfileId;
  selectedModelId: string;
  modelStatus: ModelStatusReport | null;
  isCheckingModelUpdate: boolean;
  activeProgress: ProgressEvent | null;
  setupError: string | null;
  appUpdate: AppUpdateStatus;

  targetModel: TargetModelName;
  stack: TechStackId;
  deepBlueprint: boolean;
  critiqueMode: boolean;
  commandPaletteOpen: boolean;

  projects: StudioProject[];
  activeProjectId: string | null;
  sessions: StudioSession[];
  activeSessionId: string | null;
  activeArtifactMessageId: string | null;

  isGenerating: boolean;
  isRefining: boolean;
  abortController: AbortController | null;

  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setView: (view: "onboarding" | "studio") => void;
  openVariantPicker: () => void;
  toggleSidebar: () => void;
  setSelectedQuant: (quant: QuantProfileId) => void;
  setSelectedModelId: (id: string) => void;
  setTargetModel: (model: TargetModelName) => void;
  setStack: (stack: TechStackId) => void;
  setDeepBlueprint: (enabled: boolean) => void;
  setCritiqueMode: (enabled: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  toggleCommandPalette: () => void;

  openArtifact: (messageId: string) => void;
  closeArtifact: () => void;

  createProject: (name: string, description?: string) => void;
  renameProject: (projectId: string, name: string) => void;
  selectProject: (projectId: string | null) => void;
  deleteProject: (projectId: string) => void;
  assignSessionToProject: (sessionId: string, projectId: string | null) => void;

  bootstrapApp: () => Promise<void>;
  checkModelUpdates: () => Promise<ModelStatusReport | null>;
  checkAppUpdates: () => Promise<void>;
  installAppUpdate: () => Promise<void>;
  installSelectedModel: (modelId?: string, quant?: QuantProfileId) => Promise<void>;

  sendPrompt: (content: string) => Promise<void>;
  stopGeneration: () => void;
  newSession: (projectId?: string | null) => void;
  selectSession: (id: string) => void;
  renameSession: (id: string, title: string) => void;
  deleteSession: (id: string) => void;
}

const HF_MANIFEST_URL =
  "https://huggingface.co/natekk/frame-models/resolve/main/manifest.json";

export function isTauriRuntime(): boolean {
  return typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
}

function parseSemverKey(v: string): [number, number, number, number, number] {
  const trimmed = v.trim().replace(/^v/i, "");
  const [core, pre] = trimmed.split("-", 2);
  const nums = (core || "0.0.0").split(".").map((n) => parseInt(n, 10) || 0);
  const major = nums[0] ?? 0;
  const minor = nums[1] ?? 0;
  const patch = nums[2] ?? 0;
  if (!pre) return [major, minor, patch, 1, 0];
  const preNum = parseInt(pre.split(".").pop() ?? "0", 10) || 0;
  return [major, minor, patch, 0, preNum];
}

function compareSemverDesc(a: string, b: string): number {
  const ka = parseSemverKey(a);
  const kb = parseSemverKey(b);
  for (let i = 0; i < 5; i++) {
    if (kb[i] !== ka[i]) return kb[i] - ka[i];
  }
  return 0;
}

export function selectVisibleModels(models: ModelManifestEntry[]): ModelManifestEntry[] {
  if (!models.length) return [];
  const sorted = [...models].sort((a, b) => compareSemverDesc(a.version, b.version));
  const latestOverall = sorted[0];
  if (!latestOverall.isPreview) return [latestOverall];
  const latestStable = sorted.find((m) => !m.isPreview);
  return latestStable ? [latestOverall, latestStable] : [latestOverall];
}

const FALLBACK_MODEL: ModelManifestEntry = {
  id: "frame-1-preview",
  displayName: "Frame 1 Preview",
  version: "1.0.0-preview.1",
  isPreview: true,
  ollamaTag: "frame-1-preview-4b",
  releaseNotes: "Frame 1 Preview 4B GGUF weights.",
  quants: {
    Q4_K_M: {
      quant: "Q4_K_M",
      numCtx: 3072,
      sizeBytes: 2815884288,
      ggufFilename: "Qwen3.5-4B.Q4_K_M.gguf",
      modelfileFilename: "Modelfile.q4_k_m",
      ggufUrl: "https://huggingface.co/natekk/frame-models/resolve/main/frame-1-preview/Qwen3.5-4B.Q4_K_M.gguf",
      modelfileUrl: "https://huggingface.co/natekk/frame-models/resolve/main/frame-1-preview/Modelfile.q4_k_m",
    },
    Q5_K_M: {
      quant: "Q5_K_M",
      numCtx: 4096,
      sizeBytes: 3178134528,
      ggufFilename: "Qwen3.5-4B.Q5_K_M.gguf",
      modelfileFilename: "Modelfile.q5_k_m",
      ggufUrl: "https://huggingface.co/natekk/frame-models/resolve/main/frame-1-preview/Qwen3.5-4B.Q5_K_M.gguf",
      modelfileUrl: "https://huggingface.co/natekk/frame-models/resolve/main/frame-1-preview/Modelfile.q5_k_m",
    },
    Q8_0: {
      quant: "Q8_0",
      numCtx: 6144,
      sizeBytes: 4610577408,
      ggufFilename: "Qwen3.5-4B.Q8_0.gguf",
      modelfileFilename: "Modelfile.q8_0",
      ggufUrl: "https://huggingface.co/natekk/frame-models/resolve/main/frame-1-preview/Qwen3.5-4B.Q8_0.gguf",
      modelfileUrl: "https://huggingface.co/natekk/frame-models/resolve/main/frame-1-preview/Modelfile.q8_0",
    },
  },
};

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

async function checkOllamaHttpFallback(): Promise<{
  running: boolean;
  modelInstalled: boolean;
  models: string[];
}> {
  for (const url of ["/ollama/api/tags", "http://127.0.0.1:11434/api/tags"]) {
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 1800);
      const resp = await fetch(url, { signal: controller.signal });
      window.clearTimeout(timer);
      if (!resp.ok) continue;
      const data = (await resp.json()) as { models?: Array<{ name: string }> };
      const models = (data.models ?? []).map((m) => m.name);
      const modelInstalled = models.some((m) => m.startsWith("frame-"));
      return { running: true, modelInstalled, models };
    } catch {
      // Try next endpoint
    }
  }
  return { running: false, modelInstalled: false, models: [] };
}

async function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error(`${label} timed out`)), ms);
    promise.then(
      (value) => {
        window.clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        window.clearTimeout(timer);
        reject(err);
      }
    );
  });
}

async function fetchManifestHttpFallback(installedTags: string[]): Promise<ModelStatusReport> {
  let models = [FALLBACK_MODEL];
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 3500);
    const resp = await fetch(HF_MANIFEST_URL, { signal: controller.signal });
    window.clearTimeout(timer);
    if (resp.ok) {
      const json = (await resp.json()) as { models?: ModelManifestEntry[] };
      if (json.models?.length) models = json.models;
    }
  } catch {
    // Use fallback manifest
  }

  const visibleModels = selectVisibleModels(models);
  const latest = visibleModels[0] ?? null;
  const hasLatestTag = latest
    ? installedTags.some((t) => t.startsWith(latest.ollamaTag))
    : false;

  return {
    visibleModels,
    activeModel: latest,
    installed:
      hasLatestTag && latest
        ? {
            modelId: latest.id,
            displayName: latest.displayName,
            version: latest.version,
            quant: "Q5_K_M",
            ollamaTag: latest.ollamaTag,
          }
        : null,
    installedOllamaTags: installedTags,
    updateAvailable: Boolean(latest && !hasLatestTag),
    latestVersion: latest?.version ?? null,
  };
}

export const useFrameStore = create<FrameState>()(
  persist(
    (set, get) => ({
      theme: "dark",
      view: "onboarding",
      onboardingStage: "checking",
      sidebarOpen: true,
      greetingIndex: pickRandomGreetingIndex(),

      hardware: null,
      selectedQuant: "Q5_K_M",
      selectedModelId: "frame-1-preview",
      modelStatus: null,
      isCheckingModelUpdate: false,
      activeProgress: null,
      setupError: null,
      appUpdate: {
        checking: false,
        available: false,
        version: null,
        installing: false,
        progress: 0,
        error: null,
      },

      targetModel: "Claude Sonnet 5.5",
      stack: "react-ts-tailwind",
      deepBlueprint: false,
      critiqueMode: false,
      commandPaletteOpen: false,

      projects: [],
      activeProjectId: null,
      sessions: [],
      activeSessionId: null,
      activeArtifactMessageId: null,

      isGenerating: false,
      isRefining: false,
      abortController: null,

      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((s) => ({ theme: s.theme === "light" ? "dark" : "light" })),
      setView: (view) =>
        set((s) => ({
          view,
          onboardingStage:
            view === "onboarding" &&
            (s.onboardingStage === "checking" || s.onboardingStage === "error") &&
            s.hardware !== null
              ? "choose_model"
              : s.onboardingStage,
        })),
      openVariantPicker: () => {
        const hasHardware = get().hardware !== null;
        set({
          view: "onboarding",
          onboardingStage: hasHardware ? "choose_model" : "checking",
          setupError: null,
          activeProgress: null,
        });
        void get().checkModelUpdates();
        if (!hasHardware) {
          void get().bootstrapApp();
        }
      },
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
      setSelectedQuant: (selectedQuant) => set({ selectedQuant }),
      setSelectedModelId: (selectedModelId) => set({ selectedModelId }),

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

      openArtifact: (messageId) => set({ activeArtifactMessageId: messageId }),
      closeArtifact: () => set({ activeArtifactMessageId: null }),

      createProject: (name: string, description = "") => {
        const clean = name.trim();
        if (!clean) return;
        const project: StudioProject = {
          id: crypto.randomUUID(),
          name: clean,
          description: description.trim(),
          createdAt: Date.now(),
        };
        const { greetingIndex } = get();
        set((s) => ({
          projects: [project, ...s.projects],
          activeProjectId: project.id,
          activeSessionId: null,
          activeArtifactMessageId: null,
          greetingIndex: pickRandomGreetingIndex(greetingIndex),
        }));
      },

      renameProject: (projectId: string, name: string) => {
        const clean = name.trim();
        if (!clean) return;
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === projectId ? { ...p, name: clean } : p
          ),
        }));
      },

      selectProject: (projectId: string | null) => {
        const { sessions, greetingIndex } = get();
        if (projectId === null) {
          set({ activeProjectId: null });
          return;
        }
        const matching = sessions.find((s) => s.projectId === projectId);
        if (matching) {
          const lastHandoff = [...matching.messages]
            .reverse()
            .find((m) => m.role === "assistant" && m.parsed?.handoffPrompt);
          set({
            activeProjectId: projectId,
            activeSessionId: matching.id,
            activeArtifactMessageId: lastHandoff ? lastHandoff.id : null,
            targetModel: matching.targetModel,
            stack: matching.stack,
          });
        } else {
          set({
            activeProjectId: projectId,
            activeSessionId: null,
            activeArtifactMessageId: null,
            greetingIndex: pickRandomGreetingIndex(greetingIndex),
          });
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

      assignSessionToProject: (sessionId: string, projectId: string | null) => {
        set((s) => ({
          sessions: s.sessions.map((sess) =>
            sess.id === sessionId
              ? { ...sess, projectId, updatedAt: Date.now() }
              : sess
          ),
        }));
      },

      checkModelUpdates: async () => {
        set({ isCheckingModelUpdate: true });
        try {
          let report: ModelStatusReport;
          if (isTauriRuntime()) {
            const { invoke } = await import("@tauri-apps/api/core");
            report = await invoke<ModelStatusReport>("fetch_model_manifest");
          } else {
            const fallback = await checkOllamaHttpFallback();
            report = await fetchManifestHttpFallback(fallback.models);
          }
          const defaultId =
            report.activeModel?.id ?? report.visibleModels[0]?.id ?? "frame-1-preview";
          set((s) => ({
            modelStatus: report,
            selectedModelId: s.selectedModelId || defaultId,
            isCheckingModelUpdate: false,
          }));
          return report;
        } catch {
          set({ isCheckingModelUpdate: false });
          return null;
        }
      },

      checkAppUpdates: async () => {
        if (!isTauriRuntime()) return;
        set((s) => ({ appUpdate: { ...s.appUpdate, checking: true, error: null } }));
        try {
          const { check } = await import("@tauri-apps/plugin-updater");
          const update = await check();
          if (update) {
            set({
              appUpdate: {
                checking: false,
                available: true,
                version: update.version,
                installing: false,
                progress: 0,
                error: null,
              },
            });
          } else {
            set((s) => ({
              appUpdate: { ...s.appUpdate, checking: false, available: false },
            }));
          }
        } catch {
          set((s) => ({
            appUpdate: { ...s.appUpdate, checking: false },
          }));
        }
      },

      installAppUpdate: async () => {
        if (!isTauriRuntime()) return;
        set((s) => ({
          appUpdate: { ...s.appUpdate, installing: true, progress: 5, error: null },
        }));
        try {
          const { check } = await import("@tauri-apps/plugin-updater");
          const { relaunch } = await import("@tauri-apps/plugin-process");
          const update = await check();
          if (!update) {
            set((s) => ({
              appUpdate: { ...s.appUpdate, installing: false, available: false },
            }));
            return;
          }

          let downloaded = 0;
          let total = 0;
          await update.downloadAndInstall((event) => {
            if (event.event === "Started") {
              total = event.data.contentLength ?? 0;
            } else if (event.event === "Progress") {
              downloaded += event.data.chunkLength;
              const pct =
                total > 0 ? Math.min(98, Math.round((downloaded / total) * 100)) : 50;
              set((s) => ({ appUpdate: { ...s.appUpdate, progress: pct } }));
            } else if (event.event === "Finished") {
              set((s) => ({ appUpdate: { ...s.appUpdate, progress: 100 } }));
            }
          });

          await relaunch();
        } catch (err) {
          set((s) => ({
            appUpdate: {
              ...s.appUpdate,
              installing: false,
              error: err instanceof Error ? err.message : String(err),
            },
          }));
        }
      },

      bootstrapApp: async () => {
        set({
          onboardingStage: "checking",
          setupError: null,
          greetingIndex: pickRandomGreetingIndex(),
        });

        void get().checkAppUpdates();

        try {
          if (isTauriRuntime()) {
            const { invoke } = await import("@tauri-apps/api/core");
            const { listen } = await import("@tauri-apps/api/event");

            let hw: HardwareProfile;
            try {
              hw = await withTimeout(
                invoke<HardwareProfile>("scan_hardware"),
                6000,
                "Environment scan"
              );
            } catch {
              // Never hang forever on "Checking environment…": fall back gracefully
              const fallback = await checkOllamaHttpFallback();
              hw = {
                cpuName: "Local Workstation",
                cpuCores: navigator.hardwareConcurrency || 8,
                totalRamGb: 16,
                availableRamGb: 8,
                gpuName: "Detected GPU",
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
                  reason: "Balanced default",
                },
              };
            }

            set({
              hardware: hw,
              selectedQuant: hw.recommended.quant,
            });

            // Immediately enter Studio if runtime + model are ready; refresh manifest in background so startup NEVER blocks!
            if (hw.ollamaInstalled && hw.ollamaRunning && hw.modelInstalled) {
              set({ view: "studio", onboardingStage: "choose_model", activeProgress: null });
              void get().checkModelUpdates().then((manifest) => {
                if (!manifest) return;
                set((s) => ({
                  selectedQuant:
                    (manifest.installed?.quant as QuantProfileId) || s.selectedQuant,
                  selectedModelId:
                    manifest.installed?.modelId ||
                    manifest.activeModel?.id ||
                    s.selectedModelId,
                }));
              });
              return;
            }

            // Refresh remote manifest asynchronously without blocking Onboarding
            void get().checkModelUpdates();

            if (!hw.ollamaInstalled) {
              set({
                view: "onboarding",
                onboardingStage: "installing_ollama",
                activeProgress: {
                  stage: "downloading",
                  message: "Preparing local runtime…",
                  progress: 4,
                },
              });

              const unlisten = await listen<ProgressEvent>(
                "ollama-install-progress",
                (event) => set({ activeProgress: event.payload })
              );

              try {
                await invoke("install_ollama_silent");
              } finally {
                unlisten();
              }

              const refreshedHw = await withTimeout(
                invoke<HardwareProfile>("scan_hardware"),
                6000,
                "Environment rescan"
              );
              set({
                hardware: refreshedHw,
                selectedQuant: refreshedHw.recommended.quant,
                activeProgress: null,
              });
            }

            set({
              view: "onboarding",
              onboardingStage: "choose_model",
              activeProgress: null,
            });
          } else {
            const fallback = await checkOllamaHttpFallback();
            const localReport: ModelStatusReport = {
              visibleModels: [FALLBACK_MODEL],
              activeModel: FALLBACK_MODEL,
              installed: fallback.modelInstalled
                ? {
                    modelId: FALLBACK_MODEL.id,
                    displayName: FALLBACK_MODEL.displayName,
                    version: FALLBACK_MODEL.version,
                    quant: "Q5_K_M",
                    ollamaTag: FALLBACK_MODEL.ollamaTag,
                  }
                : null,
              installedOllamaTags: fallback.models,
              updateAvailable: !fallback.modelInstalled,
              latestVersion: FALLBACK_MODEL.version,
            };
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
              modelStatus: localReport,
              selectedModelId: FALLBACK_MODEL.id,
              selectedQuant: "Q5_K_M",
              onboardingStage: "choose_model",
              view: fallback.running && fallback.modelInstalled ? "studio" : "onboarding",
            });
            // Non-blocking background manifest refresh
            void fetchManifestHttpFallback(fallback.models).then((report) => {
              set({
                modelStatus: report,
                selectedModelId: report.activeModel?.id ?? FALLBACK_MODEL.id,
              });
            });
          }
        } catch (err) {
          set({
            onboardingStage: "error",
            setupError: err instanceof Error ? err.message : String(err),
          });
        }
      },

      installSelectedModel: async (overrideModelId, overrideQuant) => {
        const modelId = overrideModelId ?? get().selectedModelId;
        const quant = overrideQuant ?? get().selectedQuant;

        set({
          selectedModelId: modelId,
          selectedQuant: quant,
          onboardingStage: "installing_model",
          setupError: null,
          activeProgress: {
            stage: "manifest",
            message: "Connecting to Hugging Face…",
            progress: 4,
          },
        });

        if (!isTauriRuntime()) {
          const check = await checkOllamaHttpFallback();
          if (check.running && check.modelInstalled) {
            set({ view: "studio", activeProgress: null });
            return;
          }
          set({
            onboardingStage: "error",
            activeProgress: null,
            setupError:
              "Run Frame Desktop natively to download weights automatically from Hugging Face (natekk/frame-models).",
          });
          return;
        }

        let unlisten: (() => void) | undefined;
        try {
          const { invoke } = await import("@tauri-apps/api/core");
          const { listen } = await import("@tauri-apps/api/event");

          unlisten = await listen<ProgressEvent>("model-install-progress", (event) => {
            set({ activeProgress: event.payload });
          });

          await invoke("install_frame_model", { modelId, quant });

          const refreshedHw = await invoke<HardwareProfile>("scan_hardware");
          await get().checkModelUpdates();

          set({
            hardware: refreshedHw,
            onboardingStage: "choose_model",
            activeProgress: null,
            view: "studio",
          });
        } catch (err) {
          set({
            onboardingStage: "error",
            activeProgress: null,
            setupError: err instanceof Error ? err.message : String(err),
          });
        } finally {
          if (unlisten) unlisten();
        }
      },

      sendPrompt: async (content: string) => {
        const trimmed = content.trim();
        if (!trimmed || get().isGenerating) return;

        const state = get();
        const existingSession = state.activeSessionId
          ? state.sessions.find((s) => s.id === state.activeSessionId)
          : undefined;

        const isNewDraft = !existingSession;
        const sessionToUse =
          existingSession ??
          createEmptySession(state.targetModel, state.stack, state.activeProjectId);

        const sessionId = sessionToUse.id;
        const isFirstMessage = sessionToUse.messages.length === 0;
        const quickTitle = isFirstMessage
          ? deriveQuickTitle(trimmed)
          : sessionToUse.title;

        const activeProject = sessionToUse.projectId
          ? state.projects.find((p) => p.id === sessionToUse.projectId)
          : undefined;

        const activeManifestModel =
          state.modelStatus?.visibleModels.find((m) => m.id === state.selectedModelId) ??
          state.modelStatus?.activeModel;
        const ollamaTag = activeManifestModel?.ollamaTag ?? "frame-1-preview-4b";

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

        const history: OllamaMessage[] = [...sessionToUse.messages, userMsg].map((m) => ({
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

        if (isNewDraft) {
          const committedSession: StudioSession = {
            ...sessionToUse,
            title: quickTitle,
            updatedAt: Date.now(),
            messages: [userMsg, assistantMsg],
          };
          set((s) => ({
            sessions: [committedSession, ...s.sessions],
            activeSessionId: committedSession.id,
            isGenerating: true,
            isRefining: false,
            abortController: controller,
          }));
        } else {
          updateSessionMessages((msgs) => [...msgs, userMsg, assistantMsg], quickTitle);
          set({
            isGenerating: true,
            isRefining: false,
            abortController: controller,
          });
        }

        try {
          let thinkEndTime: number | null = null;
          let openedArtifact = false;

          const finalRaw = await streamOllamaChat({
            modelTag: ollamaTag,
            messages: history,
            scaffold,
            quant: state.selectedQuant,
            signal: controller.signal,
            onToken: (accumulated) => {
              if (thinkEndTime === null && accumulated.includes("</think>")) {
                thinkEndTime = performance.now();
              }
              const parsed = parseFrameResponse(accumulated, scaffold.critiqueMode);
              // Automatically open Right Artifact Document Pane as soon as <handoff_prompt> streams!
              if (!openedArtifact && parsed.handoffPrompt !== null) {
                openedArtifact = true;
                set({ activeArtifactMessageId: assistantId });
              }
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
            const originalPreamble = parsed.preamble;
            const originalThink = parsed.think;
            set({ isRefining: true });
            updateSessionMessages((msgs) =>
              msgs.map((m) =>
                m.id === assistantId ? { ...m, isStreaming: false, isRefining: true } : m
              )
            );

            const repaired = await selfRepairHandoff({
              modelTag: ollamaTag,
              originalCompletion: finalRaw,
              scaffold,
              quant: state.selectedQuant,
              signal: controller.signal,
            });

            effectiveRaw = repaired.repairedCompletion;
            const repairedParsed = parseFrameResponse(effectiveRaw, scaffold.critiqueMode);
            parsed = {
              ...repairedParsed,
              // Always keep the user-facing first-pass preamble (never leak silent repair meta-chatter)
              preamble: originalPreamble || repairedParsed.preamble,
              think: originalThink ?? repairedParsed.think,
            };
            breakdown = repaired.breakdown;
          }

          if (parsed.handoffPrompt !== null) {
            set({ activeArtifactMessageId: assistantId });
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

          // Refine concise 2-4 word chat title asynchronously via Frame after first turn
          if (isFirstMessage) {
            void generateSmartTitle({ prompt: trimmed, modelTag: ollamaTag }).then(
              (smartTitle) => {
                if (!smartTitle) return;
                set((s) => ({
                  sessions: s.sessions.map((sess) =>
                    sess.id === sessionId && sess.title === quickTitle
                      ? { ...sess, title: smartTitle }
                      : sess
                  ),
                }));
              }
            );
          }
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
                        : "Unable to reach local Frame runtime.",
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
        const { abortController, activeProjectId, greetingIndex } = get();
        if (abortController) abortController.abort();
        const targetProjectId =
          explicitProjectId !== undefined ? explicitProjectId : activeProjectId;
        set({
          activeProjectId: targetProjectId,
          activeSessionId: null,
          activeArtifactMessageId: null,
          greetingIndex: pickRandomGreetingIndex(greetingIndex),
          isGenerating: false,
          isRefining: false,
          abortController: null,
        });
      },

      selectSession: (id: string) => {
        const { abortController, sessions } = get();
        if (abortController) abortController.abort();
        const found = sessions.find((s) => s.id === id);
        if (!found) return;
        // Re-open the latest handoff artifact in that session if one exists
        const lastHandoff = [...found.messages]
          .reverse()
          .find((m) => m.role === "assistant" && m.parsed?.handoffPrompt);
        set({
          activeSessionId: found.id,
          activeProjectId: found.projectId,
          activeArtifactMessageId: lastHandoff ? lastHandoff.id : null,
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
        const { sessions, activeSessionId } = get();
        const remaining = sessions.filter((s) => s.id !== id);
        if (remaining.length === 0) {
          set({
            sessions: [],
            activeSessionId: null,
            activeArtifactMessageId: null,
          });
          return;
        }
        const nextActive =
          activeSessionId === id ? remaining[0].id : activeSessionId;
        set({
          sessions: remaining,
          activeSessionId: nextActive,
          activeArtifactMessageId: null,
        });
      },
    }),
    {
      name: "frame-desktop-storage-v2",
      version: 2,
      migrate: (persistedState: unknown, version: number) => {
        const state = (persistedState ?? {}) as Record<string, unknown>;
        if (version < 2) {
          // v0.4.0 switches default theme to Dark Mode while preserving all chats & projects
          return {
            ...state,
            theme: "dark",
          };
        }
        return state;
      },
      partialize: (state) => {
        const nonEmptySessions = state.sessions
          .filter((sess) => sess.messages.length > 0)
          .map((sess) => ({
            ...sess,
            messages: sess.messages.map((m) => ({
              ...m,
              isStreaming: false,
              isRefining: false,
            })),
          }));
        const activeStillValid =
          state.activeSessionId !== null &&
          nonEmptySessions.some((s) => s.id === state.activeSessionId);
        return {
          theme: state.theme,
          sidebarOpen: state.sidebarOpen,
          selectedQuant: state.selectedQuant,
          selectedModelId: state.selectedModelId,
          targetModel: state.targetModel,
          stack: state.stack,
          deepBlueprint: state.deepBlueprint,
          projects: state.projects,
          activeProjectId: state.activeProjectId,
          sessions: nonEmptySessions,
          activeSessionId: activeStillValid ? state.activeSessionId : null,
        };
      },
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        // Clean up legacy empty chats, "Thinking Process" titles, and any `<confirmation_gate>` in saved artifacts
        const cleaned = state.sessions
          .filter((sess) => sess.messages.length > 0)
          .map((sess) => {
            const title = /^thinking\s+process/i.test(sess.title.trim())
              ? (() => {
                  const firstUser = sess.messages.find((m) => m.role === "user");
                  return firstUser ? deriveQuickTitle(firstUser.rawContent) : "Specification";
                })()
              : sess.title;
            const messages = sess.messages.map((m) =>
              m.role === "assistant" && m.parsed?.handoffPrompt
                ? {
                    ...m,
                    parsed: {
                      ...m.parsed,
                      handoffPrompt: sanitizeHandoffArtifact(m.parsed.handoffPrompt),
                    },
                  }
                : m
            );
            return { ...sess, title, messages };
          });
        state.sessions = cleaned;
        if (
          state.activeSessionId &&
          !cleaned.some((s) => s.id === state.activeSessionId)
        ) {
          state.activeSessionId = null;
        }
      },
    }
  )
);
