import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ThemeMode } from "@/store/useFrameStore";

interface ThemeToggleButtonProps {
  theme: ThemeMode;
  onToggle: () => void;
  className?: string;
}

/**
 * Animated Sun <-> Moon icon morph with smooth Apple spring rotation & scale.
 */
export function ThemeToggleButton({
  theme,
  onToggle,
  className,
}: ThemeToggleButtonProps) {
  const reduceMotion = useReducedMotion();

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={onToggle}
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      className={cn(
        "relative overflow-hidden text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
        className
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme === "light" ? (
          <motion.span
            key="moon"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, rotate: -60, scale: 0.65 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, rotate: 60, scale: 0.65 }}
            transition={
              reduceMotion
                ? { duration: 0.12 }
                : { type: "spring", stiffness: 420, damping: 28 }
            }
            className="flex items-center justify-center"
          >
            <Moon className="size-4" />
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, rotate: 60, scale: 0.65 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, rotate: -60, scale: 0.65 }}
            transition={
              reduceMotion
                ? { duration: 0.12 }
                : { type: "spring", stiffness: 420, damping: 28 }
            }
            className="flex items-center justify-center text-[var(--accent-primary)]"
          >
            <Sun className="size-4" />
          </motion.span>
        )}
      </AnimatePresence>
    </Button>
  );
}
