import { ShieldAlert } from "lucide-react";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface CritiqueCardProps {
  bodyText: string;
}

const RE_METRIC_TOKEN =
  /\b(OKLCH|APCA\s*Lc\s*(?:>=|≥|>)?\s*\d+|WCAG\s*2\.2\s*AA|Fitts(?:'s)?\s*Law|CLS|120\s*Hz|8\.33\s*ms|min-w-0|tabular-nums|44\s*px|4\.5\s*:\s*1|prefers-reduced-motion|ΔL\s*≈?\s*0\.04)\b/gi;

export function CritiqueCard({ bodyText }: CritiqueCardProps) {
  const metrics = Array.from(
    new Set((bodyText.match(RE_METRIC_TOKEN) ?? []).map((m) => m.trim()))
  );

  return (
    <section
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
        {metrics.length > 0 ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {metrics.slice(0, 6).map((metric) => (
              <Badge
                key={metric}
                variant="secondary"
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/75 px-2.5 font-mono text-[11px] tabular-nums text-[var(--text-secondary)]"
              >
                {metric}
              </Badge>
            ))}
          </div>
        ) : null}
      </div>

      <Separator className="bg-[var(--border-subtle)]" />

      <div className="px-5 py-4">
        <MarkdownRenderer content={bodyText} />
      </div>
    </section>
  );
}
