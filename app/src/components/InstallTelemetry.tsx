import { Check } from "lucide-react";
import { motion } from "motion/react";
import {
  INSTALL_STAGES,
  TOTAL_MODEL_SIZE_GB,
  type InstallStage,
} from "@/types/onboarding";
import { cn } from "@/lib/utils";

interface InstallTelemetryProps {
  progress: number;
  speedMbPerSec: number;
}

function getActiveStage(progress: number): InstallStage {
  for (let i = INSTALL_STAGES.length - 1; i >= 0; i--) {
    if (progress >= INSTALL_STAGES[i].startAt) {
      return INSTALL_STAGES[i];
    }
  }
  return INSTALL_STAGES[0];
}

export function InstallTelemetry({
  progress,
  speedMbPerSec,
}: InstallTelemetryProps) {
  const activeStage = getActiveStage(progress);
  const displayPercent = Math.min(100, Math.floor(progress));

  // Compute downloaded GB proportionally during stage 2 (16% -> 86%)
  const weightRatio = Math.min(
    1,
    Math.max(0, (progress - 16) / (86 - 16))
  );
  const downloadedGb = (weightRatio * TOTAL_MODEL_SIZE_GB).toFixed(2);

  const rightTelemetry =
    activeStage.id === "runtime"
      ? "GPU · LOCAL"
      : activeStage.id === "weights"
        ? `${downloadedGb} / ${TOTAL_MODEL_SIZE_GB.toFixed(1)} GB · ${speedMbPerSec} MB/s`
        : "SHA-256 · VERIFIED";

  return (
    <div
      className="w-full rounded-xl border border-[rgba(255,244,239,0.09)] bg-[#110E13]/90 p-4 text-left backdrop-blur-md"
      style={{
        boxShadow: "inset 0 1px 0 rgba(255, 244, 239, 0.05)",
      }}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={displayPercent}
      aria-label={`${activeStage.activeLabel}, ${displayPercent}%`}
    >
      {/* Header row: Active stage + Percentage */}
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF8A6B] opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF8A6B]" />
          </span>
          <span className="truncate text-[13px] font-medium tracking-[-0.01em] text-[#FFF4EF]">
            {activeStage.activeLabel}
          </span>
        </div>
        <span className="font-mono shrink-0 text-[13px] font-medium tabular-nums text-[#FF8A6B]">
          {displayPercent}%
        </span>
      </div>

      {/* Precision 2px GPU-composited progress filament */}
      <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-[rgba(255,244,239,0.08)]">
        <motion.div
          className="h-full w-full origin-left rounded-full"
          style={{
            background:
              "linear-gradient(90deg, #C85A49 0%, #FF8A6B 72%, #FFE6D9 100%)",
            willChange: "transform",
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: Math.max(0.01, progress / 100) }}
          transition={{ duration: 0.08, ease: "linear" }}
        />
      </div>

      {/* Footer row: 3-stage indicators + live mono telemetry */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          {INSTALL_STAGES.map((stage) => {
            const isComplete = progress >= stage.endAt;
            const isCurrent = activeStage.id === stage.id && !isComplete;

            return (
              <div
                key={stage.id}
                className={cn(
                  "flex items-center gap-1.5 font-mono text-[11px] tracking-[0.01em] transition-colors duration-200",
                  isComplete
                    ? "text-[#FFAB93]"
                    : isCurrent
                      ? "text-[#FFF4EF]"
                      : "text-[rgba(255,244,239,0.32)]"
                )}
              >
                {isComplete ? (
                  <Check className="h-3 w-3 stroke-[2.25] text-[#FF8A6B]" />
                ) : (
                  <span className="tabular-nums opacity-70">{stage.index}</span>
                )}
                <span>{stage.shortLabel}</span>
              </div>
            );
          })}
        </div>

        <span className="font-mono text-[11px] tabular-nums tracking-[0.01em] text-[rgba(255,244,239,0.48)]">
          {rightTelemetry}
        </span>
      </div>
    </div>
  );
}
