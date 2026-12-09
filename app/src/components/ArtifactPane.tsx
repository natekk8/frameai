import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Check,
  ChevronDown,
  Code2,
  Copy,
  Download,
  FileText,
  LoaderCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { ModelBrandIcon, type BrandFamily } from "@/components/ModelBrandIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { copyToClipboard } from "@/lib/clipboard";
import { extractOklchSwatches } from "@/lib/oklch";
import type { RewardBreakdown } from "@/lib/rewardEngine";
import { cn } from "@/lib/utils";

interface ArtifactPaneProps {
  title: string;
  handoffPrompt: string;
  breakdown?: RewardBreakdown;
  targetBrand: BrandFamily;
  targetModelLabel: string;
  isStreaming?: boolean;
  isRefining?: boolean;
  onClose: () => void;
}

/**
 * Claude Artifacts / Gemini Canvas-style Right Split-Pane Specification Document.
 */
export function ArtifactPane({
  title,
  handoffPrompt,
  breakdown,
  targetBrand,
  targetModelLabel,
  isStreaming = false,
  isRefining = false,
  onClose,
}: ArtifactPaneProps) {
  const [viewMode, setViewMode] = useState<"rendered" | "raw">("rendered");
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedSwatchKey, setCopiedSwatchKey] = useState<string | null>(null);
  const [showHex, setShowHex] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const reduceMotion = useReducedMotion();

  const swatches = useMemo(
    () => extractOklchSwatches(handoffPrompt),
    [handoffPrompt]
  );

  const handleCopyPrompt = async () => {
    const ok = await copyToClipboard(handoffPrompt);
    if (!ok) return;
    setCopiedPrompt(true);
    window.setTimeout(() => setCopiedPrompt(false), 1800);
  };

  const handleExportMarkdown = () => {
    const slug =
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "frame-spec";
    const blob = new Blob([handoffPrompt], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slug}.spec.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopySwatch = async (raw: string, hex: string) => {
    const value = showHex ? hex : raw;
    const ok = await copyToClipboard(value);
    if (!ok) return;
    setCopiedSwatchKey(raw);
    window.setTimeout(() => setCopiedSwatchKey(null), 1400);
  };

  const scorePct = breakdown?.scorePct ?? 100;

  return (
    <motion.aside
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 32 }}
      animate={{ opacity: 1, x: 0 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 32 }}
      transition={
        reduceMotion
          ? { duration: 0.16 }
          : { type: "spring", bounce: 0, duration: 0.34 }
      }
      aria-label="Specification Document"
      className="flex h-full w-[48%] min-w-[400px] max-w-[660px] shrink-0 flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 backdrop-blur-xl"
    >
      {/* Document Header Bar (2 clean non-overlapping rows for any split-pane width) */}
      <div className="flex flex-col gap-2.5 border-b border-[var(--border-subtle)] px-4 py-3">
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <div className="liquid-glass-pill flex size-8 shrink-0 items-center justify-center rounded-xl">
              <ModelBrandIcon family={targetBrand} className="size-4" />
            </div>
            <h2 className="min-w-0 flex-1 truncate text-sm font-medium tracking-[-0.01em] text-[var(--text-primary)]">
              {title}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <Button
              size="sm"
              onClick={() => void handleCopyPrompt()}
              className="tactile-press h-8 gap-1.5 rounded-xl bg-[var(--accent-primary)] px-3 text-xs font-medium text-[var(--primary-foreground)] hover:bg-[var(--accent-primary-hover)]"
            >
              {copiedPrompt ? (
                <Check className="size-3.5" />
              ) : (
                <Copy className="size-3.5" />
              )}
              <span>{copiedPrompt ? "Copied" : "Copy"}</span>
            </Button>

            <Button
              variant="ghost"
              size="icon-sm"
              onClick={onClose}
              aria-label="Close document pane"
              className="size-8 rounded-xl text-[var(--text-muted)] hover:bg-[var(--bg-well-hover)] hover:text-[var(--text-primary)]"
            >
              <X className="size-4" />
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
            <span className="truncate">{targetModelLabel}</span>
            <span>·</span>
            {isStreaming || isRefining ? (
              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[var(--accent-primary)]">
                <LoaderCircle className="size-3 animate-spin" />
                {isRefining ? "Refining…" : "Writing…"}
              </span>
            ) : breakdown ? (
              <button
                type="button"
                onClick={() => setShowRules((v) => !v)}
                className="inline-flex shrink-0 items-center gap-1 font-mono tabular-nums text-[var(--accent-emerald)] hover:underline"
              >
                <ShieldCheck className="size-3" />
                <span>{scorePct}%</span>
                <ChevronDown
                  className={cn(
                    "size-2.5 transition-transform duration-150",
                    showRules && "rotate-180"
                  )}
                />
              </button>
            ) : (
              <span className="shrink-0 font-mono">Specification</span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {/* Doc / Raw Sliding Pill Toggle */}
            <div className="flex items-center rounded-xl bg-[var(--seg-track-bg)] p-0.5">
              {(
                [
                  { id: "rendered", label: "Doc", icon: FileText },
                  { id: "raw", label: "Raw", icon: Code2 },
                ] as const
              ).map((tab) => {
                const active = viewMode === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setViewMode(tab.id)}
                    className={cn(
                      "relative flex h-7 items-center gap-1 rounded-[9px] px-2.5 text-xs transition-colors duration-150",
                      active
                        ? "font-medium text-[var(--text-primary)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="artifact-view-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 26, mass: 0.85 }}
                        className="absolute inset-0 rounded-[9px] border border-[var(--seg-active-border)] bg-[var(--seg-active-bg)] shadow-[var(--seg-active-shadow)]"
                      />
                    ) : null}
                    <Icon className="relative z-10 size-3.5" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={handleExportMarkdown}
                    aria-label="Export Markdown"
                    className="size-8 rounded-xl text-[var(--text-secondary)] hover:bg-[var(--bg-well-hover)] hover:text-[var(--text-primary)]"
                  >
                    <Download className="size-3.5" />
                  </Button>
                }
              />
              <TooltipContent>Export .spec.md</TooltipContent>
            </Tooltip>
          </div>
        </div>
      </div>

      {/* Expandable Contract Linter Rules */}
      {showRules && breakdown ? (
        <div className="panel-reveal flex flex-wrap gap-1.5 border-b border-[var(--border-subtle)] bg-[var(--bg-well)] px-4 py-2.5">
          {breakdown.passedRules.map((rule) => (
            <Badge
              key={rule}
              variant="secondary"
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono text-[10px] text-[var(--text-secondary)]"
            >
              ✓ {rule}
            </Badge>
          ))}
          {breakdown.failedRules.map((rule) => (
            <Badge
              key={rule}
              variant="destructive"
              className="rounded-full font-mono text-[10px]"
            >
              ✕ {rule}
            </Badge>
          ))}
        </div>
      ) : null}

      {/* Extracted Perceptual OKLCH Swatches */}
      {swatches.length > 0 ? (
        <div className="flex flex-col gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-well)] px-4 py-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
              Palette ({swatches.length})
            </span>
            <button
              type="button"
              onClick={() => setShowHex((v) => !v)}
              className="rounded-md px-1.5 py-0.5 font-mono text-[10.5px] text-[var(--text-secondary)] hover:bg-[var(--bg-well-hover)] hover:text-[var(--text-primary)]"
            >
              {showHex ? "#HEX" : "OKLCH"}
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {swatches.map((swatch) => {
              const isCopied = copiedSwatchKey === swatch.raw;
              return (
                <button
                  key={swatch.raw}
                  type="button"
                  onClick={() => void handleCopySwatch(swatch.raw, swatch.hex)}
                  title={`Copy ${showHex ? swatch.hex : swatch.raw}`}
                  className="tactile-press flex min-h-7 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-left"
                >
                  <span
                    className="size-3 shrink-0 rounded-[3px] border border-black/10 dark:border-white/15"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="font-mono text-[10.5px] tabular-nums text-[var(--text-secondary)]">
                    {isCopied ? "Copied" : showHex ? swatch.hex : swatch.raw}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Full-Height Document Body */}
      <div className="min-h-0 flex-1 select-text overflow-y-auto px-6 py-5">
        {viewMode === "rendered" ? (
          <MarkdownRenderer content={handoffPrompt} />
        ) : (
          <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-[1.68] text-[var(--text-primary)]">
            {handoffPrompt}
          </pre>
        )}
      </div>

      <Separator className="bg-[var(--border-subtle)]" />
      <div className="flex items-center justify-between px-4 py-2 text-[11px] text-[var(--text-muted)]">
        <span className="font-mono tabular-nums">
          {handoffPrompt.length.toLocaleString()} chars ·{" "}
          {handoffPrompt.split(/\r?\n/).length} lines
        </span>
        <span className="font-mono">Ready for {targetModelLabel}</span>
      </div>
    </motion.aside>
  );
}
