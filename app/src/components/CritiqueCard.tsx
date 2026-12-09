import { useState } from "react";
import { Check, Copy, ShieldAlert } from "lucide-react";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { copyToClipboard } from "@/lib/clipboard";

interface CritiqueCardProps {
  bodyText: string;
}

const RE_METRIC_TOKEN =
  /\b(OKLCH|APCA\s*Lc\s*(?:>=|≥|>)?\s*\d+|WCAG\s*2\.2\s*AA|Fitts(?:'s)?\s*Law|CLS|120\s*Hz|8\.33\s*ms|min-w-0|tabular-nums|44\s*px|4\.5\s*:\s*1|prefers-reduced-motion|ΔL\s*≈?\s*0\.04)\b/gi;

export function CritiqueCard({ bodyText }: CritiqueCardProps) {
  const [copied, setCopied] = useState(false);
  const metrics = Array.from(
    new Set((bodyText.match(RE_METRIC_TOKEN) ?? []).map((m) => m.trim()))
  );

  const handleCopy = async () => {
    const ok = await copyToClipboard(bodyText);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section
      data-liquid=""
      aria-label="Design Audit"
      className="surface-card flex flex-col overflow-hidden rounded-2xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-lg bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
            <ShieldAlert className="size-3.5" />
          </div>
          <h3 className="text-sm font-medium tracking-[-0.01em] text-[var(--text-primary)]">
            Design Audit
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {metrics.slice(0, 5).map((metric) => (
            <Badge
              key={metric}
              variant="secondary"
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/75 px-2.5 font-mono text-[11px] tabular-nums text-[var(--text-secondary)]"
            >
              {metric}
            </Badge>
          ))}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => void handleCopy()}
            aria-label="Copy design audit"
            className="h-7 gap-1.5 rounded-lg px-2 text-xs text-[var(--text-muted)] hover:bg-[var(--bg-well-hover)] hover:text-[var(--text-primary)]"
          >
            {copied ? (
              <Check className="size-3.5 text-[var(--accent-emerald)]" />
            ) : (
              <Copy className="size-3.5" />
            )}
            <span>{copied ? "Copied" : "Copy"}</span>
          </Button>
        </div>
      </div>

      <Separator className="bg-[var(--border-subtle)]" />

      <div className="select-text px-5 py-4">
        <MarkdownRenderer content={bodyText} />
      </div>
    </section>
  );
}
