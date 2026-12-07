import { motion } from "motion/react";
import type { OnboardingPhase } from "@/types/onboarding";

interface FrameApertureProps {
  phase: OnboardingPhase;
  progress: number;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function FrameAperture({ phase, progress }: FrameApertureProps) {
  const isInstalling = phase === "installing";
  const isReady = phase === "ready";
  const isLaunched = phase === "launched";

  // Subtle GPU-only inward tightening during installation, crisp lock-in on ready
  const insetOffset = isInstalling ? 5 : 0;
  const cornerOpacity = isReady || isLaunched ? 0.95 : isInstalling ? 0.78 : 0.48;
  const cornerColor = isReady || isLaunched ? "#FF8A6B" : isInstalling ? "#FFAB93" : "rgba(255, 244, 239, 0.52)";

  const springTransition = isReady
    ? { type: "spring" as const, stiffness: 340, damping: 26, mass: 0.8 }
    : { type: "spring" as const, stiffness: 250, damping: 28, mass: 0.9 };

  return (
    <div className="relative inline-flex items-center justify-center px-10 py-6 sm:px-12 sm:py-7">
      {/* Subtle hairline perimeter box */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[4px] border"
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          borderColor: isReady
            ? "rgba(255, 138, 107, 0.24)"
            : isInstalling
              ? "rgba(255, 244, 239, 0.08)"
              : "rgba(255, 244, 239, 0.06)",
        }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      />

      {/* One-shot Terracotta Dusk lock-in rim pulse when reaching ready */}
      {isReady && (
        <motion.div
          key="lock-pulse"
          className="pointer-events-none absolute inset-0 rounded-[4px] border border-[#FF8A6B]"
          initial={{ opacity: 0.65, scale: 1 }}
          animate={{ opacity: 0, scale: 1.035 }}
          transition={{ duration: 0.68, ease: EASE_OUT_EXPO }}
        />
      )}

      {/* Top hairline progress filament during installation */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] overflow-hidden"
        aria-hidden="true"
      >
        <motion.div
          className="h-full w-full origin-left"
          style={{
            background:
              "linear-gradient(90deg, rgba(200,90,73,0.4) 0%, #FF8A6B 70%, #FFE6D9 100%)",
          }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{
            scaleX: isInstalling ? progress / 100 : isReady || isLaunched ? 1 : 0,
            opacity: isInstalling ? 0.95 : isReady ? 0.55 : 0,
          }}
          transition={{
            scaleX: { duration: 0.12, ease: "linear" },
            opacity: { duration: 0.35, ease: EASE_OUT_EXPO },
          }}
        />
      </div>

      {/* Four architectural corner brackets */}
      {/* Top-Left */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-3.5 w-3.5 border-l-[1.5px] border-t-[1.5px]"
        style={{ borderColor: cornerColor }}
        initial={{ x: -10, y: -10, opacity: 0 }}
        animate={{ x: insetOffset, y: insetOffset, opacity: cornerOpacity }}
        transition={springTransition}
      />

      {/* Top-Right */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-3.5 w-3.5 border-r-[1.5px] border-t-[1.5px]"
        style={{ borderColor: cornerColor }}
        initial={{ x: 10, y: -10, opacity: 0 }}
        animate={{ x: -insetOffset, y: insetOffset, opacity: cornerOpacity }}
        transition={springTransition}
      />

      {/* Bottom-Left */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 border-b-[1.5px] border-l-[1.5px]"
        style={{ borderColor: cornerColor }}
        initial={{ x: -10, y: 10, opacity: 0 }}
        animate={{ x: insetOffset, y: -insetOffset, opacity: cornerOpacity }}
        transition={springTransition}
      />

      {/* Bottom-Right */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-3.5 w-3.5 border-b-[1.5px] border-r-[1.5px]"
        style={{ borderColor: cornerColor }}
        initial={{ x: 10, y: 10, opacity: 0 }}
        animate={{ x: -insetOffset, y: -insetOffset, opacity: cornerOpacity }}
        transition={springTransition}
      />

      {/* Serene, monumental wordmark — zero bouncing letters, zero shifting dots */}
      <motion.h1
        className="font-display relative z-10 select-none text-[56px] font-medium leading-none tracking-[-0.035em] text-[#FFF4EF] sm:text-[72px]"
        style={{
          fontFeatureSettings: '"kern" 1, "liga" 1',
          textShadow: isReady
            ? "0 0 36px rgba(255, 138, 107, 0.16)"
            : "0 2px 24px rgba(9, 8, 10, 0.45)",
        }}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
      >
        Frame
      </motion.h1>
    </div>
  );
}
