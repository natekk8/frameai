import { useMemo, useState } from "react";
import {
  Check,
  ChevronDown,
  Code2,
  Copy,
  Download,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { ModelBrandIcon, type BrandFamily } from "@/components/ModelBrandIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { extractOklchSwatches } from "@/lib/oklch";
import type { RewardBreakdown } from "@/lib/rewardEngine";

interface HandoffCardProps {
  preamble?: string;
  handoffPrompt: string;
  breakdown?: RewardBreakdown;
  targetBrand: BrandFamily;
  targetModelLabel: string;
  sessionTitle?: string;
}

export function HandoffCard({
  preamble,
  handoffPrompt,
  breakdown,
  targetBrand,
  targetModelLabel,
  sessionTitle = "frame-specification",
}: HandoffCardProps) {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedSwatchKey, setCopiedSwatchKey] = useState<string | null>(null);
  const [showHex, setShowHex] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [viewMode, setViewMode] = useState<"rendered" | "raw">("rendered");

  const swatches = useMemo(
    () => extractOklchSwatches(handoffPrompt),
    [handoffPrompt]
  );

  const handleCopyPrompt = async () => {
    await navigator.clipboard.writeText(handoffPrompt);
    setCopiedPrompt(true);
    window.setTimeout(() => setCopiedPrompt(false), 1800);
  };

  const handleExportMarkdown = () => {
    const slug =
      sessionTitle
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
    await navigator.clipboard.writeText(value);
    setCopiedSwatchKey(raw);
    window.setTimeout(() => setCopiedSwatchKey(null), 1400);
  };

  const scorePct = breakdown?.scorePct ?? 100;

  return (
    <div className="flex flex-col gap-3">
      {preamble ? (
        <p className="text-pretty text-sm leading-[1.6] text-[var(--text-secondary)]">
          {preamble}
        </p>
      ) : null}

      <section
        aria-label="Production Handoff Specification"
        className="surface-card flex flex-col overflow-hidden rounded-2xl"
      >
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white/[0.02] px-5 py-3.5">
          <div className="flex min-w-0 flex-wrap items-center gap-2.5">
            <ModelBrandIcon family={targetBrand} className="size-4" />
            <div className="flex items-baseline gap-2">
              <h3 className="text-sm font-medium tracking-[-0.01em] text-[var(--text-primary)]">
                Handoff Specification
              </h3>
              <span className="text-xs text-[var(--text-muted)]">
                {targetModelLabel}
              </span>
            </div>

            {breakdown ? (
              <button
                type="button"
                onClick={() => setShowRules((v) => !v)}
                className="tactile-press inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/80 px-2.5 py-1 text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <ShieldCheck className="size-3.5 text-[var(--accent-emerald)]" />
                <span className="font-mono tabular-nums">
                  Verified · {scorePct}%
                </span>
                <ChevronDown
                  className={`size-3 transition-transform duration-150 ease-[var(--ease-out)] ${
                    showRules ? "rotate-180" : ""
                  }`}
                />
              </button>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <ToggleGroup
              value={[viewMode]}
              onValueChange={(vals) => {
                const next = vals[0] as "rendered" | "raw" | undefined;
                if (next) setViewMode(next);
              }}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/75 p-0.5"
            >
              <ToggleGroupItem
                value="rendered"
                aria-label="Rendered Markdown"
                className="h-8 gap-1.5 rounded-md px-2.5 text-xs text-[var(--text-muted)] data-[pressed]:bg-[var(--bg-elevated)] data-[pressed]:text-[var(--text-primary)]"
              >
                <FileText className="size-3.5" />
                <span>Preview</span>
              </ToggleGroupItem>
              <ToggleGroupItem
                value="raw"
                aria-label="Raw Markdown"
                className="h-8 gap-1.5 rounded-md px-2.5 text-xs text-[var(--text-muted)] data-[pressed]:bg-[var(--bg-elevated)] data-[pressed]:text-[var(--text-primary)]"
              >
                <Code2 className="size-3.5" />
                <span>Raw</span>
              </ToggleGroupItem>
            </ToggleGroup>

            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon-sm"
                    onClick={handleExportMarkdown}
                    aria-label="Export Markdown specification"
                    className="size-9 rounded-xl border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70"
                  >
                    <Download />
                  </Button>
                }
              />
              <TooltipContent>Export as .spec.md</TooltipContent>
            </Tooltip>

            <Button
              size="sm"
              onClick={() => void handleCopyPrompt()}
              className="h-9 rounded-xl bg-[var(--accent-primary)] px-3.5 text-xs font-medium text-[var(--primary-foreground)] hover:opacity-92"
            >
              {copiedPrompt ? (
                <Check data-icon="inline-start" />
              ) : (
                <Copy data-icon="inline-start" />
              )}
              {copiedPrompt ? "Copied" : "Copy Prompt"}
            </Button>
          </div>
        </div>

        {/* Expandable Contract Linter Breakdown */}
        {showRules && breakdown ? (
          <>
            <Separator className="bg-[var(--border-subtle)]" />
            <div className="panel-reveal flex flex-wrap gap-1.5 bg-[var(--bg-canvas)]/55 px-5 py-3">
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
          </>
        ) : null}

        {/* Extracted Live OKLCH Swatches */}
        {swatches.length > 0 ? (
          <>
            <Separator className="bg-[var(--border-subtle)]" />
            <div className="flex flex-col gap-2.5 bg-[var(--bg-canvas)]/35 px-5 py-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--text-muted)]">
                  Perceptual Palette ({swatches.length})
                </span>
                <button
                  type="button"
                  onClick={() => setShowHex((v) => !v)}
                  className="rounded-md px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors duration-150 hover:bg-white/[0.06] hover:text-[var(--text-primary)]"
                >
                  Format: {showHex ? "#HEX" : "OKLCH"}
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
                      className="tactile-press flex min-h-8 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/80 px-2.5 py-1 text-left hover:border-white/20"
                    >
                      <span
                        className="size-3.5 shrink-0 rounded-[4px] border border-white/15"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span className="font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
                        {isCopied ? "Copied" : showHex ? swatch.hex : swatch.raw}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        ) : null}

        <Separator className="bg-[var(--border-subtle)]" />

        {/* Body: Editorial Markdown or Raw Prompt */}
        <div className="max-h-[560px] overflow-y-auto px-5 py-4">
          {viewMode === "rendered" ? (
            <MarkdownRenderer content={handoffPrompt} />
          ) : (
            <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-[1.65] text-[var(--text-primary)]">
              {handoffPrompt}
            </pre>
          )}
        </div>
      </section>
    </div>
  );
}
