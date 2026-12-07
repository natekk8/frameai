import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDownToLine,
  ArrowRight,
  Check,
  Cpu,
  HardDrive,
  RotateCcw,
} from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { FrameAperture } from "@/components/FrameAperture";
import { InstallTelemetry } from "@/components/InstallTelemetry";
import type { OnboardingPhase } from "@/types/onboarding";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SIMULATED_INSTALL_MS = 9000;

const PHASE_COPY: Record<
  OnboardingPhase,
  { title: string; subtitle: string }
> = {
  idle: {
    title: "Design intelligence, local to your machine.",
    subtitle:
      "Layout, hierarchy, and motion briefs — computed entirely offline.",
  },
  installing: {
    title: "Preparing your local studio.",
    subtitle:
      "Model weights stay on disk. Zero cloud telemetry or external requests.",
  },
  ready: {
    title: "Frame is ready.",
    subtitle: "Local engine verified and loaded into memory.",
  },
  launched: {
    title: "Workspace initialized.",
    subtitle: "Local design runtime is active and ready for your first brief.",
  },
};

export function App() {
  const [phase, setPhase] = useState<OnboardingPhase>("idle");
  const [progress, setProgress] = useState(0);
  const [speedMbPerSec, setSpeedMbPerSec] = useState(348);
  const rafRef = useRef<number | null>(null);

  const startInstall = useCallback(() => {
    if (phase !== "idle") return;
    setProgress(0);
    setPhase("installing");
  }, [phase]);

  const launchWorkspace = useCallback(() => {
    if (phase !== "ready") return;
    setPhase("launched");
  }, [phase]);

  const replayOnboarding = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setProgress(0);
    setPhase("idle");
  }, []);

  // Keyboard shortcut: Enter advances idle -> installing and ready -> launched
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Enter" || event.repeat) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const activeTag = document.activeElement?.tagName;
      if (activeTag === "BUTTON" || activeTag === "A") return;

      if (phase === "idle") {
        event.preventDefault();
        startInstall();
      } else if (phase === "ready") {
        event.preventDefault();
        launchWorkspace();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, startInstall, launchWorkspace]);

  // Smooth 60 FPS realistic ~9s 3-stage local engine installation
  useEffect(() => {
    if (phase !== "installing") return;

    let startTime: number | null = null;
    let lastSpeedUpdate = 0;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / SIMULATED_INSTALL_MS);

      // Non-linear realistic pacing:
      // 0..0.16 (runtime check), 0.16..0.86 (weight download), 0.86..1.0 (verify)
      let mapped: number;
      if (t < 0.16) {
        mapped = (t / 0.16) * 16;
      } else if (t < 0.86) {
        const localT = (t - 0.16) / 0.7;
        const smooth = localT + Math.sin(localT * Math.PI * 2) * 0.018;
        mapped = 16 + Math.min(1, Math.max(0, smooth)) * 70;
      } else {
        const localT = (t - 0.86) / 0.14;
        const easeOut = 1 - Math.pow(1 - localT, 2);
        mapped = 86 + easeOut * 14;
      }

      setProgress(Math.min(100, mapped));

      // Gentle throughput jitter every ~450ms for realistic telemetry
      if (now - lastSpeedUpdate > 450) {
        lastSpeedUpdate = now;
        const wave = Math.round(336 + Math.sin(now / 650) * 42 + Math.cos(now / 310) * 18);
        setSpeedMbPerSec(wave);
      }

      if (t < 1) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setPhase("ready");
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [phase]);

  const copy = PHASE_COPY[phase];

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-[100dvh] w-full flex-col justify-between bg-[#09080A] text-[#FFF4EF]">
        <AmbientBackdrop phase={phase} />

        {/* Minimal Top Corner Chrome */}
        <header className="relative z-10 flex h-[72px] w-full items-center justify-between px-6 sm:px-[72px]">
          <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[rgba(255,244,239,0.48)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF8A6B]" />
            <span>Frame</span>
            <span className="text-[rgba(255,244,239,0.2)]">/</span>
            <span className="text-[rgba(255,244,239,0.34)]">v0.1 Local</span>
          </div>

          <div className="flex items-center gap-3">
            {(phase === "ready" || phase === "launched") && (
              <motion.button
                type="button"
                onClick={replayOnboarding}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                className="frame-focus-ring inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] tracking-[0.02em] text-[rgba(255,244,239,0.52)] transition-colors duration-150 hover:bg-[rgba(255,244,239,0.05)] hover:text-[#FFF4EF]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Replay</span>
              </motion.button>
            )}

            <div className="hidden sm:flex items-center gap-2 rounded-full border border-[rgba(255,244,239,0.08)] bg-[#110E13]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[rgba(255,244,239,0.56)]">
              <span
                className={
                  phase === "ready" || phase === "launched"
                    ? "h-1.5 w-1.5 rounded-full bg-[#FF8A6B]"
                    : phase === "installing"
                      ? "h-1.5 w-1.5 animate-pulse rounded-full bg-[#FFAB93]"
                      : "h-1.5 w-1.5 rounded-full bg-[rgba(255,244,239,0.32)]"
                }
              />
              <span>
                {phase === "idle"
                  ? "Offline First"
                  : phase === "installing"
                    ? "Installing"
                    : "Engine Ready"}
              </span>
            </div>
          </div>
        </header>

        {/* Focused Centered Native-Installer Stage */}
        <main className="relative z-10 flex flex-1 items-center justify-center px-6 py-10">
          <section
            aria-label="Frame onboarding"
            className="flex w-full max-w-[460px] flex-col items-center text-center"
          >
            {/* Architectural Aperture + Wordmark */}
            <div className="mb-8">
              <FrameAperture phase={phase} progress={progress} />
            </div>

            {/* Fixed-height Copy Slot — zero vertical layout shift */}
            <div
              className="mb-9 flex h-[76px] w-full flex-col items-center justify-center"
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={phase}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
                  className="flex flex-col items-center gap-2"
                >
                  <p className="text-[18px] font-medium leading-[1.3] tracking-[-0.02em] text-[#FFF4EF] sm:text-[19px]">
                    {copy.title}
                  </p>
                  <p className="max-w-[390px] text-[14px] leading-[1.5] tracking-[-0.006em] text-[rgba(255,244,239,0.58)]">
                    {copy.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Fixed-height Action Chamber — zero center-of-gravity jump */}
            <div className="flex min-h-[124px] w-full flex-col items-center justify-start">
              <AnimatePresence mode="wait">
                {phase === "idle" && (
                  <motion.div
                    key="idle-actions"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                    className="flex w-full flex-col items-center gap-5"
                  >
                    <button
                      type="button"
                      onClick={startInstall}
                      className="frame-primary-btn frame-focus-ring group inline-flex h-12 cursor-pointer items-center justify-center gap-2.5 rounded-xl px-6 text-[14px] font-medium tracking-[-0.01em]"
                    >
                      <ArrowDownToLine className="h-4 w-4 stroke-[2] transition-transform duration-150 group-hover:translate-y-[1px]" />
                      <span>Install Local Engine</span>
                      <kbd className="ml-1 hidden sm:inline-flex h-5 items-center rounded border border-[rgba(28,12,26,0.16)] bg-[rgba(28,12,26,0.06)] px-1.5 font-mono text-[10px] font-medium text-[rgba(28,12,26,0.68)]">
                        ↵
                      </kbd>
                    </button>

                    {/* Compact mono hardware spec strip */}
                    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 font-mono text-[11px] tracking-[0.01em] text-[rgba(255,244,239,0.42)]">
                      <span className="inline-flex items-center gap-1.5">
                        <HardDrive className="h-3 w-3 text-[#FF8A6B]/80" />
                        <span>2.4 GB</span>
                      </span>
                      <span className="text-[rgba(255,244,239,0.16)]">·</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Cpu className="h-3 w-3 text-[#FF8A6B]/80" />
                        <span>Local GPU</span>
                      </span>
                      <span className="text-[rgba(255,244,239,0.16)]">·</span>
                      <span>Zero Cloud</span>
                    </div>
                  </motion.div>
                )}

                {phase === "installing" && (
                  <motion.div
                    key="installing-telemetry"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                    className="w-full"
                  >
                    <InstallTelemetry
                      progress={progress}
                      speedMbPerSec={speedMbPerSec}
                    />
                  </motion.div>
                )}

                {phase === "ready" && (
                  <motion.div
                    key="ready-actions"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                    className="flex w-full flex-col items-center gap-4"
                  >
                    <button
                      type="button"
                      onClick={launchWorkspace}
                      className="frame-accent-btn frame-focus-ring group inline-flex h-12 cursor-pointer items-center justify-center gap-2.5 rounded-xl px-7 text-[14px] font-medium tracking-[-0.01em]"
                    >
                      <span>Launch Frame</span>
                      <ArrowRight className="h-4 w-4 stroke-[2] transition-transform duration-150 group-hover:translate-x-[2px]" />
                      <kbd className="ml-1 hidden sm:inline-flex h-5 items-center rounded border border-[rgba(25,9,23,0.18)] bg-[rgba(25,9,23,0.08)] px-1.5 font-mono text-[10px] font-medium text-[rgba(25,9,23,0.72)]">
                        ↵
                      </kbd>
                    </button>

                    <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[rgba(255,244,239,0.48)]">
                      <Check className="h-3.5 w-3.5 text-[#FF8A6B]" />
                      <span>2.40 GB verified · Ready for offline inference</span>
                    </div>
                  </motion.div>
                )}

                {phase === "launched" && (
                  <motion.div
                    key="launched-state"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                    className="flex w-full flex-col items-center gap-4"
                  >
                    <div className="inline-flex items-center gap-2.5 rounded-xl border border-[rgba(255,138,107,0.28)] bg-[#110E13]/90 px-4 py-2.5 font-mono text-[12px] text-[#FFE6D9]">
                      <span className="h-2 w-2 rounded-full bg-[#FF8A6B]" />
                      <span>LOCAL ENGINE ACTIVE · 2.40 GB LOADED</span>
                    </div>

                    <button
                      type="button"
                      onClick={replayOnboarding}
                      className="frame-focus-ring inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[12px] text-[rgba(255,244,239,0.52)] transition-colors duration-150 hover:bg-[rgba(255,244,239,0.05)] hover:text-[#FFF4EF]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Replay Onboarding</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>
        </main>

        {/* Minimal Bottom Footer Chrome */}
        <footer className="relative z-10 flex h-[72px] w-full items-center justify-between px-6 font-mono text-[11px] text-[rgba(255,244,239,0.32)] sm:px-[72px]">
          <span>100% on-device · No account required</span>
          <span className="hidden sm:inline">
            {phase === "idle" || phase === "ready"
              ? "Press Enter to continue"
              : phase === "installing"
                ? "Local installation in progress"
                : "Runtime standing by"}
          </span>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
