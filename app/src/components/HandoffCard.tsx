import { useMemo, useState } from "react";
import {
  Check,
  Copy,
  FileText,
  LoaderCircle,
  PanelRightOpen,
  ShieldCheck,
} from "lucide-react";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { ModelBrandIcon, type BrandFamily } from "@/components/ModelBrandIcon";
import { Button } from "@/components/ui/button";
import { extractOklchSwatches } from "@/lib/oklch";
import type { RewardBreakdown } from "@/lib/rewardEngine";
import { cn } from "@/lib/utils";

interface HandoffCardProps {
  preamble?: string;
  handoffPrompt: string;
  breakdown?: RewardBreakdown;
  targetBrand: BrandFamily;
  targetModelLabel: string;
  sessionTitle?: string;
  isStreaming?: boolean;
  isOpenInPane?: boolean;
  onOpenArtifact: () => void;
}

/**
 * Compact Claude Artifact / Gemini Document Card rendered inline in chat.
 */
export function HandoffCard({
  preamble,
  handoffPrompt,
  breakdown,
  targetBrand,
  targetModelLabel,
  sessionTitle = "Blueprint Specification",
  isStreaming = false,
  isOpenInPane = false,
  onOpenArtifact,
}: HandoffCardProps) {
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const swatches = useMemo(
    () => extractOklchSwatches(handoffPrompt).slice(0, 6),
    [handoffPrompt]
  );

  const handleCopyPrompt = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(handoffPrompt);
    setCopiedPrompt(true);
    window.setTimeout(() => setCopiedPrompt(false), 1800);
  };

  const scorePct = breakdown?.scorePct ?? 100;

  return (
    <div className="flex flex-col gap-3">
      {preamble ? <MarkdownRenderer content={preamble} /> : null}

      <div
        role="button"
        tabIndex={0}
        onClick={onOpenArtifact}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpenArtifact();
          }
        }}
        className={cn(
          "surface-card hover-lift group flex cursor-pointer items-center justify-between gap-3 rounded-2xl p-4 text-left transition-[border-color,box-shadow] duration-150",
          isOpenInPane
            ? "border-[var(--accent-primary)]/55 ring-1 ring-[var(--accent-primary)]/20"
            : "hover:border-[var(--accent-primary)]/35"
        )}
      >
        <div className="flex min-w-0 items-center gap-3.5">
          <div className="liquid-glass-pill flex size-10 shrink-0 items-center justify-center rounded-xl text-[var(--accent-primary)]">
            {isStreaming ? (
              <LoaderCircle className="size-4.5 animate-spin" />
            ) : (
              <FileText className="size-4.5" />
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="truncate text-sm font-medium text-[var(--text-primary)]">
                {sessionTitle}
              </span>
              {breakdown && !isStreaming ? (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--accent-emerald)]/12 px-2 py-0.5 font-mono text-[10.5px] tabular-nums text-[var(--accent-emerald)]">
                  <ShieldCheck className="size-3" />
                  {scorePct}%
                </span>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <ModelBrandIcon family={targetBrand} className="size-3.5" />
                <span>{targetModelLabel}</span>
              </span>
              <span>·</span>
              <span className="font-mono text-[11px] tabular-nums">
                {isStreaming
                  ? "Compiling live…"
                  : `${handoffPrompt.split(/\r?\n/).length} lines`}
              </span>
              {swatches.length > 0 ? (
                <span className="inline-flex items-center gap-1 pl-1">
                  {swatches.map((sw) => (
                    <span
                      key={sw.raw}
                      className="size-2.5 rounded-full border border-black/15 dark:border-white/20"
                      style={{ backgroundColor: sw.hex }}
                    />
                  ))}
                </span>
              ) : null}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={(e) => void handleCopyPrompt(e)}
            aria-label="Copy specification prompt"
            className="size-9 rounded-xl text-[var(--text-secondary)] hover:bg-[var(--bg-well-hover)] hover:text-[var(--text-primary)]"
          >
            {copiedPrompt ? (
              <Check className="size-4 text-[var(--accent-emerald)]" />
            ) : (
              <Copy className="size-4" />
            )}
          </Button>
          <span className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[var(--accent-primary-soft)] px-3 text-xs font-medium text-[var(--accent-primary)]">
            <PanelRightOpen className="size-3.5" />
            <span>{isOpenInPane ? "Viewing" : "Open"}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
