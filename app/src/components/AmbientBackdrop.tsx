import { motion } from "motion/react";
import type { OnboardingPhase } from "@/types/onboarding";

interface AmbientBackdropProps {
  phase: OnboardingPhase;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AmbientBackdrop({ phase }: AmbientBackdropProps) {
  const isWarm = phase === "ready" || phase === "launched";
  const isInstalling = phase === "installing";

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Controlled Terracotta Dusk atmospheric horizon — upper center */}
      <motion.div
        className="absolute left-1/2 top-[-24%] h-[680px] w-[960px] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse 62% 54% at 50% 42%, rgba(255, 138, 107, 0.14) 0%, rgba(162, 76, 81, 0.09) 34%, rgba(61, 25, 57, 0.09) 64%, rgba(9, 8, 10, 0) 100%)",
          willChange: "transform, opacity",
        }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{
          opacity: isWarm ? 1 : isInstalling ? 0.92 : 0.78,
          scale: isWarm ? 1.06 : isInstalling ? 1.02 : 1,
        }}
        transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
      />

      {/* Deep plum dusk anchor at lower center for subtle depth */}
      <div
        className="absolute bottom-[-32%] left-1/2 h-[540px] w-[880px] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(61, 25, 57, 0.22) 0%, rgba(9, 8, 10, 0) 72%)",
        }}
      />

      {/* Architectural 1px hairline rails (subtle studio drafting frame) */}
      <div className="absolute inset-x-0 top-[72px] h-px bg-[rgba(255,244,239,0.04)]" />
      <div className="absolute inset-x-0 bottom-[72px] h-px bg-[rgba(255,244,239,0.04)]" />
      <div className="hidden sm:block absolute inset-y-0 left-[72px] w-px bg-[rgba(255,244,239,0.035)]" />
      <div className="hidden sm:block absolute inset-y-0 right-[72px] w-px bg-[rgba(255,244,239,0.035)]" />

      {/* Four subtle intersection ticks */}
      <div className="hidden sm:block absolute left-[68px] top-[72px] h-px w-[9px] bg-[rgba(255,138,107,0.22)]" />
      <div className="hidden sm:block absolute left-[72px] top-[68px] h-[9px] w-px bg-[rgba(255,138,107,0.22)]" />
      <div className="hidden sm:block absolute right-[68px] top-[72px] h-px w-[9px] bg-[rgba(255,138,107,0.22)]" />
      <div className="hidden sm:block absolute right-[72px] top-[68px] h-[9px] w-px bg-[rgba(255,138,107,0.22)]" />
      <div className="hidden sm:block absolute left-[68px] bottom-[72px] h-px w-[9px] bg-[rgba(255,244,239,0.12)]" />
      <div className="hidden sm:block absolute left-[72px] bottom-[68px] h-[9px] w-px bg-[rgba(255,244,239,0.12)]" />
      <div className="hidden sm:block absolute right-[68px] bottom-[72px] h-px w-[9px] bg-[rgba(255,244,239,0.12)]" />
      <div className="hidden sm:block absolute right-[72px] bottom-[68px] h-[9px] w-px bg-[rgba(255,244,239,0.12)]" />

      {/* Ultra-fine static grain to prevent gradient banding */}
      <div className="frame-grain-overlay absolute inset-0" />
    </div>
  );
}
