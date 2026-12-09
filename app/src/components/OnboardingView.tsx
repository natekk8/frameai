import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Cpu,
  RefreshCw,
} from "lucide-react";
import { BrandIcon } from "@/components/BrandIcon";
import { FrameMark } from "@/components/FrameMark";
import { ThemeToggleButton } from "@/components/ThemeToggleButton";
import { Button } from "@/components/ui/button";
import { QUANT_PROFILES, type QuantProfileId } from "@/lib/models";
import { cn } from "@/lib/utils";
import { isTauriRuntime, useFrameStore } from "@/store/useFrameStore";

const QUANT_LIST: QuantProfileId[] = ["Q4_K_M", "Q5_K_M", "Q8_0"];

function formatGb(bytes?: number): string {
  if (!bytes) return "";
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}

export function OnboardingView() {
  const {
    theme,
    onboardingStage,
    hardware,
    selectedQuant,
    selectedModelId,
    modelStatus,
    activeProgress,
    setupError,
    toggleTheme,
    setSelectedQuant,
    setSelectedModelId,
    setView,
    bootstrapApp,
    installSelectedModel,
  } = useFrameStore();

  const reduceMotion = useReducedMotion();

  const visibleModels = modelStatus?.visibleModels ?? [];
  const activeEntry =
    visibleModels.find((m) => m.id === selectedModelId) ??
    modelStatus?.activeModel ?? {
      id: "frame-1-preview",
      displayName: "Frame 1 Preview",
      version: "1.0.0-preview.1",
      isPreview: true,
      ollamaTag: "frame-1-preview-4b",
      quants: {},
    };

  const gpuBrand =
    hardware?.isAppleSilicon
      ? "apple"
      : hardware?.gpuVendor === "NVIDIA"
        ? "nvidia"
        : null;

  const progressPct = Math.max(0, Math.min(100, activeProgress?.progress ?? 6));

  return (
    <main className="studio-ambient-canvas relative flex h-screen w-full items-center justify-center overflow-y-auto px-6 py-10">
      {/* Animated Theme Toggle */}
      <div className="absolute right-5 top-5">
        <ThemeToggleButton
          theme={theme}
          onToggle={toggleTheme}
          className="liquid-glass-pill size-10 rounded-full"
        />
      </div>

      <div className="flex w-full max-w-[500px] flex-col items-center gap-7">
        {/* Centered Brand Emblem & Sentient Wordmark */}
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: [0.23, 1, 0.32, 1] }}
          className="flex flex-col items-center gap-3 text-center"
        >
          <FrameMark size="lg" />
          <div className="flex flex-col gap-1">
            <h1 className="font-editorial text-balance text-[46px] leading-[1.02] text-[var(--text-primary)]">
              Frame
            </h1>
            <p className="text-sm text-[var(--text-secondary)]">
              Local UI/UX Architecture Studio
            </p>
          </div>
        </motion.div>

        {/* Animated Stage Container */}
        <AnimatePresence mode="wait">
          {/* STAGE 1 & 3: Pure Minimalist Progress Bar (Checking / Installing Ollama / Installing Model) */}
          {onboardingStage === "checking" ||
          onboardingStage === "installing_ollama" ||
          onboardingStage === "installing_model" ? (
            <motion.section
              key={onboardingStage}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -6 }}
              transition={
                reduceMotion
                  ? { duration: 0.16 }
                  : { type: "spring", bounce: 0, duration: 0.38 }
              }
              aria-label="Installation Progress"
              data-liquid=""
              className="liquid-glass-panel flex w-full flex-col items-center gap-5 rounded-[26px] px-7 py-8 text-center"
            >
              <div className="flex flex-col gap-1">
                <h2 className="text-sm font-medium text-[var(--text-primary)]">
                  {onboardingStage === "checking"
                    ? "Checking Environment"
                    : onboardingStage === "installing_ollama"
                      ? "Installing Local Runtime"
                      : `Installing ${activeEntry.displayName}`}
                </h2>
                <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  {activeProgress?.message ??
                    (onboardingStage === "checking"
                      ? "Scanning hardware and models…"
                      : "Preparing…")}
                  {activeProgress?.downloadedMb && activeProgress?.totalMb
                    ? ` · ${activeProgress.downloadedMb.toFixed(0)} / ${activeProgress.totalMb.toFixed(0)} MB`
                    : ""}
                </p>
              </div>

              {/* Smooth Animated Liquid Glass Progress Bar */}
              <div className="flex w-full flex-col gap-2">
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--seg-track-bg)] p-[1px]">
                  <motion.div
                    className="h-full rounded-full bg-[var(--accent-primary)]"
                    initial={{ width: "4%" }}
                    animate={{
                      width:
                        onboardingStage === "checking"
                          ? "35%"
                          : `${progressPct}%`,
                    }}
                    transition={{ type: "spring", stiffness: 180, damping: 26 }}
                  />
                </div>
                {onboardingStage !== "checking" ? (
                  <span className="font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
                    {progressPct}%
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setView("studio")}
                    className="mt-1 self-center text-xs text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--text-primary)]"
                  >
                    Continue to Studio
                  </button>
                )}
              </div>
            </motion.section>
          ) : onboardingStage === "error" ? (
            <motion.section
              key="error"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="liquid-glass-panel flex w-full flex-col items-center gap-4 rounded-[26px] p-6 text-center"
            >
              <p className="text-xs leading-[1.55] text-red-600 dark:text-red-200">
                {setupError ?? "Setup could not complete."}
              </p>
              <div className="flex items-center gap-2.5">
                <Button
                  onClick={() => void bootstrapApp()}
                  className="h-10 rounded-xl bg-[var(--accent-primary)] px-4 text-xs font-medium text-[var(--primary-foreground)]"
                >
                  <RefreshCw data-icon="inline-start" />
                  Retry
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setView("studio")}
                  className="h-10 rounded-xl border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-xs"
                >
                  Open Studio
                </Button>
              </div>
            </motion.section>
          ) : (
            /* STAGE 2: Choose Model (if both preview & stable) & Quantization Recommended for PC */
            <motion.section
              key="choose_model"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -8 }}
              transition={
                reduceMotion
                  ? { duration: 0.18 }
                  : { type: "spring", bounce: 0, duration: 0.42 }
              }
              aria-label="Choose Model Precision"
              className="liquid-glass-panel flex w-full flex-col gap-5 rounded-[26px] p-6"
            >
              {/* Detected Hardware Compact Pill Row */}
              {hardware ? (
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-well)] px-4 py-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    {gpuBrand ? (
                      <BrandIcon
                        brand={gpuBrand}
                        className={gpuBrand === "nvidia" ? "h-3 w-auto" : "size-4"}
                      />
                    ) : (
                      <Cpu className="size-4 shrink-0 text-[var(--text-secondary)]" />
                    )}
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate text-xs font-medium text-[var(--text-primary)]">
                        {hardware.gpuName}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                        {hardware.vramTotalGb !== null
                          ? `${hardware.vramTotalGb.toFixed(1)} GB VRAM`
                          : "Unified"}{" "}
                        · {hardware.totalRamGb.toFixed(0)} GB RAM
                      </span>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-[var(--accent-primary-soft)] px-2.5 py-1 font-mono text-[10.5px] font-medium text-[var(--accent-primary)]">
                    {hardware.recommended.quant}
                  </span>
                </div>
              ) : null}

              {/* Model Channel Selector (Shown when BOTH preview + older stable exist per exact rule) */}
              {visibleModels.length > 1 ? (
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-medium text-[var(--text-secondary)]">
                    Release Channel
                  </span>
                  <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-[var(--seg-track-bg)] p-1">
                    {visibleModels.map((model) => {
                      const active = model.id === activeEntry.id;
                      return (
                        <button
                          key={model.id}
                          type="button"
                          onClick={() => setSelectedModelId(model.id)}
                          className="relative flex h-10 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-medium"
                        >
                          {active ? (
                            <motion.span
                              layoutId="onboarding-channel-pill"
                              transition={{ type: "spring", stiffness: 460, damping: 36 }}
                              className="absolute inset-0 rounded-xl border border-[var(--seg-active-border)] bg-[var(--seg-active-bg)] shadow-[var(--seg-active-shadow)]"
                            />
                          ) : null}
                          <span className="relative z-10 text-[var(--text-primary)]">
                            {model.displayName}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {/* Quantization Picker with Sliding layoutId Apple Spring */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[var(--text-secondary)]">
                    {activeEntry.displayName} · Choose Variant
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                    ctx {QUANT_PROFILES[selectedQuant].numCtx}
                  </span>
                </div>

                <div className="grid w-full grid-cols-3 gap-1.5 rounded-2xl bg-[var(--seg-track-bg)] p-1">
                  {QUANT_LIST.map((q) => {
                    const meta = QUANT_PROFILES[q];
                    const isSelected = selectedQuant === q;
                    const isRecommended = hardware?.recommended.quant === q;
                    const assetSize = activeEntry.quants?.[q]?.sizeBytes;

                    return (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setSelectedQuant(q)}
                        className="relative flex h-[64px] flex-col items-center justify-center gap-0.5 rounded-xl px-2 text-center"
                      >
                        {isSelected ? (
                          <motion.span
                            layoutId="onboarding-quant-pill"
                            transition={{ type: "spring", stiffness: 460, damping: 36 }}
                            className="absolute inset-0 rounded-xl border border-[var(--seg-active-border)] bg-[var(--seg-active-bg)] shadow-[var(--seg-active-shadow)]"
                          />
                        ) : null}
                        <span className="relative z-10 font-mono text-xs font-medium text-[var(--text-primary)]">
                          {q}
                        </span>
                        <span
                          className={cn(
                            "relative z-10 text-[10px]",
                            isRecommended
                              ? "font-medium text-[var(--accent-primary)]"
                              : "text-[var(--text-muted)]"
                          )}
                        >
                          {isRecommended ? "Recommended" : meta.label}
                        </span>
                        {assetSize ? (
                          <span className="relative z-10 font-mono text-[9.5px] tabular-nums text-[var(--text-muted)]">
                            {formatGb(assetSize)}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Primary Install / Apply CTA */}
              <div className="flex flex-col items-center gap-2.5 pt-1">
                <Button
                  onClick={() => void installSelectedModel(activeEntry.id, selectedQuant)}
                  className="h-11 w-full gap-2 rounded-xl bg-[var(--accent-primary)] font-medium text-[var(--primary-foreground)] hover:bg-[var(--accent-primary-hover)]"
                >
                  <span>
                    {hardware?.modelInstalled
                      ? `Apply ${selectedQuant} · ${activeEntry.displayName}`
                      : `Install ${activeEntry.displayName}`}
                  </span>
                  <ArrowRight data-icon="inline-end" />
                </Button>

                {hardware?.modelInstalled || !isTauriRuntime() ? (
                  <button
                    type="button"
                    onClick={() => setView("studio")}
                    className="rounded-md px-2 py-1 text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
                  >
                    Back to Studio
                  </button>
                ) : null}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
