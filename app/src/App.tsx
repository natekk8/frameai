import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CommandPalette } from "@/components/CommandPalette";
import { LiquidGlassBackdrop } from "@/components/LiquidGlassDefs";
import { OnboardingView } from "@/components/OnboardingView";
import { StudioView } from "@/components/StudioView";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useFrameStore } from "@/store/useFrameStore";

export default function App() {
  const theme = useFrameStore((s) => s.theme);
  const view = useFrameStore((s) => s.view);
  const bootstrapApp = useFrameStore((s) => s.bootstrapApp);
  const toggleCommandPalette = useFrameStore((s) => s.toggleCommandPalette);
  const newSession = useFrameStore((s) => s.newSession);
  const toggleSidebar = useFrameStore((s) => s.toggleSidebar);
  const setView = useFrameStore((s) => s.setView);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    void bootstrapApp();
  }, [bootstrapApp]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      if (!mod) return;
      const key = e.key.toLowerCase();

      if (key === "k") {
        e.preventDefault();
        toggleCommandPalette();
      } else if (key === "n" && !e.shiftKey) {
        e.preventDefault();
        setView("studio");
        newSession();
      } else if (key === "b" && view === "studio") {
        e.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [newSession, setView, toggleCommandPalette, toggleSidebar, view]);

  return (
    <TooltipProvider>
      <LiquidGlassBackdrop />
      <AnimatePresence mode="wait">
        {view === "onboarding" ? (
          <motion.div
            key="onboarding"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            className="h-full w-full"
          >
            <OnboardingView />
          </motion.div>
        ) : (
          <motion.div
            key="studio"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            className="h-full w-full"
          >
            <StudioView />
          </motion.div>
        )}
      </AnimatePresence>
      <CommandPalette />
    </TooltipProvider>
  );
}
