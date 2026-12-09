import { useEffect, useMemo, useRef, useState } from "react";
import {
  Cpu,
  Layers,
  Moon,
  PanelLeft,
  Plus,
  Search,
  ShieldAlert,
  Sun,
} from "lucide-react";
import { BrandIcon } from "@/components/BrandIcon";
import { ModelBrandIcon } from "@/components/ModelBrandIcon";
import { Input } from "@/components/ui/input";
import { TARGET_MODELS, TECH_STACKS } from "@/lib/models";
import { cn } from "@/lib/utils";
import { useFrameStore } from "@/store/useFrameStore";

interface PaletteCommand {
  id: string;
  label: string;
  group: string;
  icon: React.ReactNode;
  run: () => void;
}

/**
 * Instant 0 ms Spotlight Command Palette (zero open/close animation).
 */
export function CommandPalette() {
  const {
    theme,
    commandPaletteOpen,
    setCommandPaletteOpen,
    critiqueMode,
    deepBlueprint,
    sidebarOpen,
    toggleTheme,
    setCritiqueMode,
    setDeepBlueprint,
    toggleSidebar,
    setTargetModel,
    setStack,
    setView,
    openVariantPicker,
    newSession,
  } = useFrameStore();

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const commands: PaletteCommand[] = useMemo(() => {
    const base: PaletteCommand[] = [
      {
        id: "new-spec",
        label: "New Specification",
        group: "Studio",
        icon: <Plus className="size-4 text-[var(--accent-primary)]" />,
        run: () => {
          setView("studio");
          newSession();
        },
      },
      {
        id: "toggle-theme",
        label: theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode",
        group: "Appearance",
        icon:
          theme === "light" ? (
            <Moon className="size-4 text-[var(--text-secondary)]" />
          ) : (
            <Sun className="size-4 text-[var(--accent-primary)]" />
          ),
        run: () => toggleTheme(),
      },
      {
        id: "toggle-critique",
        label: critiqueMode ? "Exit Design Audit" : "Design Audit Mode",
        group: "Studio",
        icon: <ShieldAlert className="size-4 text-[var(--accent-primary)]" />,
        run: () => setCritiqueMode(!critiqueMode),
      },
      {
        id: "toggle-deep",
        label: deepBlueprint ? "Standard Spec Depth" : "Full Spec A–Z",
        group: "Studio",
        icon: <Layers className="size-4 text-[var(--accent-apple)]" />,
        run: () => setDeepBlueprint(!deepBlueprint),
      },
      {
        id: "toggle-sidebar",
        label: sidebarOpen ? "Hide Sidebar" : "Show Sidebar",
        group: "Studio",
        icon: <PanelLeft className="size-4 text-[var(--text-secondary)]" />,
        run: () => toggleSidebar(),
      },
      {
        id: "hardware-setup",
        label: "Runtime & Hardware",
        group: "Engine",
        icon: <Cpu className="size-4 text-[var(--text-secondary)]" />,
        run: () => openVariantPicker(),
      },
    ];

    const stackCmds: PaletteCommand[] = TECH_STACKS.map((s) => ({
      id: `stack-${s.id}`,
      label: s.label,
      group: "Stack",
      icon: <BrandIcon brand={s.brand} className="size-4" />,
      run: () => setStack(s.id),
    }));

    const modelCmds: PaletteCommand[] = TARGET_MODELS.map((m) => ({
      id: `model-${m.name}`,
      label: `${m.familyLabel} · ${m.displayName}`,
      group: "Model",
      icon: <ModelBrandIcon family={m.brand} className="size-4" />,
      run: () => setTargetModel(m.name),
    }));

    return [...base, ...stackCmds, ...modelCmds];
  }, [
    theme,
    critiqueMode,
    deepBlueprint,
    sidebarOpen,
    newSession,
    toggleTheme,
    setCritiqueMode,
    setDeepBlueprint,
    toggleSidebar,
    setStack,
    setTargetModel,
    setView,
    openVariantPicker,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery("");
      setSelectedIndex(0);
      inputRef.current?.focus();
    }
  }, [commandPaletteOpen]);

  useEffect(() => {
    if (selectedIndex >= filtered.length) {
      setSelectedIndex(Math.max(0, filtered.length - 1));
    }
  }, [filtered.length, selectedIndex]);

  if (!commandPaletteOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      setCommandPaletteOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) =>
        filtered.length > 0 ? (i + 1) % filtered.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) =>
        filtered.length > 0 ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = filtered[selectedIndex];
      if (item) {
        item.run();
        setCommandPaletteOpen(false);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/25 pt-[14vh] dark:bg-black/55"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setCommandPaletteOpen(false);
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
        onKeyDown={handleKeyDown}
        className="popover-surface flex w-full max-w-[520px] flex-col overflow-hidden rounded-[22px]"
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] px-4 py-3">
          <Search className="size-4 shrink-0 text-[var(--text-muted)]" />
          <Input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search commands, models, or stacks…"
            className="h-9 border-0 bg-transparent dark:bg-transparent px-0 text-sm shadow-none focus-visible:ring-0"
          />
          <span className="shrink-0 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-well)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
            ESC
          </span>
        </div>

        <div className="max-h-[340px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-xs text-[var(--text-muted)]">
              No matching commands.
            </p>
          ) : (
            <div className="flex flex-col gap-0.5">
              {filtered.map((cmd, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <button
                    key={cmd.id}
                    type="button"
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => {
                      cmd.run();
                      setCommandPaletteOpen(false);
                    }}
                    className={cn(
                      "flex min-h-10 w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-xs",
                      isActive
                        ? "bg-[var(--bg-well-hover)] text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)]"
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      {cmd.icon}
                      <span className="truncate font-medium">{cmd.label}</span>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.05em] text-[var(--text-muted)]">
                      {cmd.group}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-well)] px-4 py-2 text-[11px] text-[var(--text-muted)]">
          <span>↑↓ Navigate · ⏎ Execute</span>
          <span className="font-mono">0 ms</span>
        </div>
      </div>
    </div>
  );
}
