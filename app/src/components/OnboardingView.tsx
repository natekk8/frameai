import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Cpu,
  Download,
  FolderOpen,
  LoaderCircle,
  Moon,
  RefreshCw,
  Sun,
} from "lucide-react";
import { BrandIcon } from "@/components/BrandIcon";
import { FrameMark } from "@/components/FrameMark";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { QUANT_PROFILES, type QuantProfileId } from "@/lib/models";
import { cn } from "@/lib/utils";
import { useFrameStore } from "@/store/useFrameStore";

const QUANT_LIST: QuantProfileId[] = ["Q4_K_M", "Q5_K_M", "Q8_0"];

export function OnboardingView() {
  const {
    theme,
    hardware,
    isScanningHardware,
    hardwareError,
    selectedQuant,
    ggufDir,
    isInitializingModel,
    setupProgress,
    setupError,
    toggleTheme,
    setSelectedQuant,
    setGgufDir,
    setView,
    scanHardware,
    initializeModel,
    openOllamaInstaller,
  } = useFrameStore();

  const [showWeightsPath, setShowWeightsPath] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    void scanHardware();
  }, [scanHardware]);

  const activeQuantMeta = QUANT_PROFILES[selectedQuant];
  const gpuBrand =
    hardware?.isAppleSilicon
      ? "apple"
      : hardware?.gpuVendor === "NVIDIA"
        ? "nvidia"
        : null;

  const stepHardwareDone = Boolean(hardware && !isScanningHardware);
  const stepRuntimeDone = Boolean(hardware?.ollamaRunning && hardware?.modelInstalled);

  const steps = [
    { label: "Hardware", done: stepHardwareDone, active: !stepHardwareDone },
    {
      label: "Runtime",
      done: stepRuntimeDone,
      active: stepHardwareDone && !stepRuntimeDone,
    },
    { label: "Studio", done: false, active: stepRuntimeDone },
  ];

  return (
    <main className="studio-ambient-canvas relative flex h-screen w-full items-center justify-center overflow-y-auto px-6 py-10">
      {/* Subtle Light/Dark Mode Switcher */}
      <div className="absolute right-5 top-5">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={toggleTheme}
          aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          className="liquid-glass-pill size-10 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          {theme === "light" ? <Moon className="size-4" /> : <Sun className="size-4" />}
        </Button>
      </div>

      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.965, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={
          reduceMotion
            ? { duration: 0.18, ease: "easeOut" }
            : { type: "spring", bounce: 0, duration: 0.44 }
        }
        className="flex w-full max-w-[520px] flex-col gap-6"
      >
        {/* Centered Editorial Brand Identity */}
        <div className="flex flex-col items-center gap-3 text-center">
          <FrameMark size="lg" />
          <div className="flex flex-col gap-1">
            <h1 className="font-editorial text-balance text-[46px] leading-[1.02] text-[var(--text-primary)]">
              Frame
            </h1>
            <p className="text-sm text-[var(--text-secondary)]">
              Local UI/UX Architecture Studio
            </p>
          </div>
        </div>

        {/* Liquid Glass Environment Calibration Card */}
        <section
          aria-label="Runtime Environment Calibration"
          className="liquid-glass-panel flex flex-col gap-5 rounded-[26px] p-6"
        >
          {/* Centered 3-Step Readiness Bar */}
          <div className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-well)] px-4 py-2.5">
            {steps.map((step, i) => (
              <div key={step.label} className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex size-5 items-center justify-center rounded-full font-mono text-[10px] tabular-nums",
                    step.done
                      ? "bg-[var(--accent-emerald)]/15 text-[var(--accent-emerald)]"
                      : step.active
                        ? "bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]"
                        : "bg-[var(--bg-well-hover)] text-[var(--text-muted)]"
                  )}
                >
                  {step.done ? <Check className="size-3" /> : i + 1}
                </span>
                <span
                  className={cn(
                    "text-xs",
                    step.done || step.active
                      ? "font-medium text-[var(--text-primary)]"
                      : "text-[var(--text-muted)]"
                  )}
                >
                  {step.label}
                </span>
              </div>
            ))}
          </div>

          {/* Header Row */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 flex-col gap-0.5">
              <h2 className="text-sm font-medium tracking-[-0.01em] text-[var(--text-primary)]">
                Hardware &amp; Engine
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Calibrated for{" "}
                <span className="font-mono text-[var(--text-secondary)]">
                  frame-1-preview-4b
                </span>
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => void scanHardware()}
              disabled={isScanningHardware || isInitializingModel}
              aria-label="Rescan local hardware"
              className="size-9 rounded-full text-[var(--text-secondary)] hover:bg-[var(--bg-well-hover)] hover:text-[var(--text-primary)]"
            >
              <RefreshCw className={isScanningHardware ? "animate-spin" : undefined} />
            </Button>
          </div>

          {/* Hardware Telemetry Well */}
          {isScanningHardware && !hardware ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-well)] p-4">
              <div className="grid grid-cols-2 gap-3">
                <Skeleton className="h-9 rounded-lg" />
                <Skeleton className="h-9 rounded-lg" />
              </div>
              <Skeleton className="h-12 w-full rounded-lg" />
            </div>
          ) : hardware ? (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-x-4 gap-y-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-well)] p-4">
                <div className="flex min-w-0 flex-col gap-1">
                  <span className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    Accelerator
                  </span>
                  <div className="flex min-w-0 items-center gap-2">
                    {gpuBrand ? (
                      <BrandIcon
                        brand={gpuBrand}
                        className={gpuBrand === "nvidia" ? "h-3 w-auto" : "size-3.5"}
                      />
                    ) : (
                      <Cpu className="size-3.5 shrink-0 text-[var(--text-secondary)]" />
                    )}
                    <span className="truncate text-xs font-medium text-[var(--text-primary)]">
                      {hardware.gpuName}
                    </span>
                  </div>
                </div>

                <div className="flex min-w-0 flex-col gap-1">
                  <span className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    Memory
                  </span>
                  <span className="truncate font-mono text-xs tabular-nums text-[var(--text-primary)]">
                    {hardware.vramTotalGb !== null
                      ? `${hardware.vramTotalGb.toFixed(1)} GB VRAM`
                      : "Unified"}{" "}
                    · {hardware.totalRamGb.toFixed(0)} GB RAM
                  </span>
                </div>

                <div className="flex min-w-0 flex-col gap-1">
                  <span className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    Processor
                  </span>
                  <span className="truncate text-xs text-[var(--text-secondary)]">
                    {hardware.cpuName} ({hardware.cpuCores}c)
                  </span>
                </div>

                <div className="flex min-w-0 flex-col gap-1">
                  <span className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    Runtime
                  </span>
                  <div className="flex items-center gap-2">
                    <BrandIcon brand="ollama" className="size-3.5" />
                    <span
                      className={
                        hardware.ollamaRunning
                          ? "size-1.5 shrink-0 rounded-full bg-[var(--accent-emerald)]"
                          : hardware.ollamaInstalled
                            ? "size-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                            : "size-1.5 shrink-0 rounded-full bg-red-500"
                      }
                    />
                    <span className="truncate text-xs text-[var(--text-secondary)]">
                      {hardware.ollamaRunning
                        ? hardware.modelInstalled
                          ? "Ready"
                          : "Running"
                        : hardware.ollamaInstalled
                          ? "Idle"
                          : "Not Installed"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Precision Tier Segmented Selector */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[var(--text-secondary)]">
                    Model Precision
                  </span>
                  <Badge
                    variant="secondary"
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-well)] px-2.5 font-mono text-[11px] tabular-nums text-[var(--text-secondary)]"
                  >
                    ctx {activeQuantMeta.numCtx}
                  </Badge>
                </div>

                <ToggleGroup
                  value={[selectedQuant]}
                  onValueChange={(values) => {
                    const next = values[0] as QuantProfileId | undefined;
                    if (next) setSelectedQuant(next);
                  }}
                  className="grid w-full grid-cols-3 gap-1.5 rounded-2xl bg-[var(--seg-track-bg)] p-1"
                >
                  {QUANT_LIST.map((q) => {
                    const meta = QUANT_PROFILES[q];
                    const isRecommended = hardware.recommended.quant === q;
                    return (
                      <ToggleGroupItem
                        key={q}
                        value={q}
                        aria-label={`${q} ${meta.label}`}
                        className="tactile-press flex h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl border border-transparent bg-transparent px-2 text-xs data-[pressed]:border-[var(--seg-active-border)] data-[pressed]:bg-[var(--seg-active-bg)] data-[pressed]:shadow-[var(--seg-active-shadow)]"
                      >
                        <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
                          {q}
                        </span>
                        <span
                          className={cn(
                            "text-[10.5px]",
                            isRecommended
                              ? "font-medium text-[var(--accent-primary)]"
                              : "text-[var(--text-muted)]"
                          )}
                        >
                          {isRecommended ? "Recommended" : meta.label}
                        </span>
                      </ToggleGroupItem>
                    );
                  })}
                </ToggleGroup>
              </div>
            </div>
          ) : null}

          {hardwareError ? (
            <p className="rounded-xl border border-red-500/25 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-600 dark:text-red-200">
              {hardwareError}
            </p>
          ) : null}

          {/* Discreet Local GGUF Override */}
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => setShowWeightsPath((v) => !v)}
              className="flex w-fit items-center gap-1.5 rounded-md py-0.5 text-xs text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--text-primary)]"
            >
              <FolderOpen className="size-3.5" />
              <span>Local weights path (optional)</span>
              <ChevronDown
                className={`size-3.5 transition-transform duration-150 ease-[var(--ease-out)] ${
                  showWeightsPath ? "rotate-180" : ""
                }`}
              />
            </button>

            {showWeightsPath ? (
              <div className="panel-reveal">
                <Input
                  value={ggufDir}
                  onChange={(e) => setGgufDir(e.target.value)}
                  placeholder="Auto-downloads from GitHub Releases if not found locally"
                  className="h-10 rounded-xl border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono text-xs"
                />
              </div>
            ) : null}
          </div>

          {/* Live Download / Setup Progress */}
          {setupProgress && isInitializingModel ? (
            <div className="panel-reveal flex flex-col gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] px-3.5 py-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="truncate text-[var(--text-secondary)]">
                  {setupProgress.message}
                </span>
                <span className="font-mono tabular-nums text-[var(--text-primary)]">
                  {setupProgress.progress}%
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--seg-track-bg)]">
                <div
                  className="h-full rounded-full bg-[var(--accent-primary)] transition-[width] duration-200 ease-[var(--ease-out)]"
                  style={{ width: `${setupProgress.progress}%` }}
                />
              </div>
            </div>
          ) : null}

          {setupError ? (
            <p className="rounded-xl border border-red-500/25 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-600 dark:text-red-200">
              {setupError}
            </p>
          ) : null}

          <Separator className="bg-[var(--border-subtle)]" />

          {/* Primary Actions */}
          <div className="flex flex-col items-center gap-3">
            <div className="flex w-full items-center gap-2.5">
              <Button
                onClick={() =>
                  stepRuntimeDone ? setView("studio") : void initializeModel()
                }
                disabled={isInitializingModel || isScanningHardware}
                className="h-11 flex-1 gap-2 rounded-xl bg-[var(--accent-primary)] font-medium text-[var(--primary-foreground)] hover:bg-[var(--accent-primary-hover)]"
              >
                {isInitializingModel ? (
                  <>
                    <LoaderCircle data-icon="inline-start" className="animate-spin" />
                    <span>Installing Runtime…</span>
                  </>
                ) : (
                  <>
                    <span>
                      {stepRuntimeDone
                        ? "Open Frame Studio"
                        : "Install & Launch Frame"}
                    </span>
                    <ArrowRight data-icon="inline-end" />
                  </>
                )}
              </Button>

              {hardware && !hardware.ollamaInstalled ? (
                <Button
                  variant="outline"
                  onClick={() => void openOllamaInstaller()}
                  className="h-11 rounded-xl border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                >
                  <Download data-icon="inline-start" />
                  Install Ollama
                </Button>
              ) : null}
            </div>

            {!stepRuntimeDone ? (
              <button
                type="button"
                onClick={() => setView("studio")}
                className="rounded-md px-2 py-1 text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
              >
                Skip (already running)
              </button>
            ) : null}
          </div>
        </section>
      </motion.div>
    </main>
  );
}
