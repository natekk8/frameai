import { useEffect } from "react";
import { CommandPalette } from "@/components/CommandPalette";
import { OnboardingView } from "@/components/OnboardingView";
import { StudioView } from "@/components/StudioView";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useFrameStore } from "@/store/useFrameStore";

export default function App() {
  const theme = useFrameStore((s) => s.theme);
  const view = useFrameStore((s) => s.view);
  const toggleCommandPalette = useFrameStore((s) => s.toggleCommandPalette);
  const newSession = useFrameStore((s) => s.newSession);
  const toggleSidebar = useFrameStore((s) => s.toggleSidebar);
  const setView = useFrameStore((s) => s.setView);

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
      {view === "onboarding" ? <OnboardingView /> : <StudioView />}
      <CommandPalette />
    </TooltipProvider>
  );
}
