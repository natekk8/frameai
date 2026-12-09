import { cn } from "@/lib/utils";

interface FrameMarkProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * Custom architectural drafting emblem for Frame Desktop (Light & Dark calibrated).
 */
export function FrameMark({ className, size = "md" }: FrameMarkProps) {
  const boxSize =
    size === "lg"
      ? "size-14 rounded-[18px]"
      : size === "sm"
        ? "size-7 rounded-lg"
        : "size-9 rounded-xl";
  const glyphSize =
    size === "lg" ? "size-7" : size === "sm" ? "size-3.5" : "size-4.5";

  return (
    <div
      className={cn(
        "liquid-glass-pill flex shrink-0 items-center justify-center",
        boxSize,
        className
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" fill="none" className={glyphSize}>
        <rect
          x="3.25"
          y="3.25"
          width="17.5"
          height="17.5"
          rx="4.25"
          stroke="currentColor"
          strokeOpacity="0.82"
          strokeWidth="1.65"
        />
        <path
          d="M9.25 3.75V20.25"
          stroke="currentColor"
          strokeOpacity="0.32"
          strokeWidth="1.4"
        />
        <path
          d="M9.25 10.5H20.25"
          stroke="currentColor"
          strokeOpacity="0.32"
          strokeWidth="1.4"
        />
        <circle cx="14.75" cy="15.35" r="2.2" fill="var(--accent-primary)" />
      </svg>
    </div>
  );
}
