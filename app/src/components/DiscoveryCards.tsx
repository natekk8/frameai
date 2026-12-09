import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, CornerDownLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { DiscoveryCard } from "@/lib/rewardEngine";
import { cn } from "@/lib/utils";

interface DiscoveryCardsProps {
  cards: DiscoveryCard[];
  disabled?: boolean;
  onSubmitDecisions: (summary: string) => void;
}

export function DiscoveryCards({
  cards,
  disabled = false,
  onSubmitDecisions,
}: DiscoveryCardsProps) {
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [customDrafts, setCustomDrafts] = useState<Record<string, string>>({});
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const reduceMotion = useReducedMotion();

  const answeredCount = cards.filter((c) => Boolean(selections[c.id]?.trim())).length;
  const allAnswered = cards.length > 0 && answeredCount === cards.length;

  const dispatchDecisions = (finalSelections: Record<string, string>) => {
    if (submitted || disabled) return;
    setSubmitted(true);
    const lines = cards.map(
      (c) => `- **${c.question}** → ${finalSelections[c.id]}`
    );
    onSubmitDecisions(
      `Architectural decisions:\n${lines.join("\n")}\n\nCompile the full <handoff_prompt> now.`
    );
  };

  const handleSelectOption = (card: DiscoveryCard, label: string, idx: number) => {
    if (submitted || disabled) return;
    const next = { ...selections, [card.id]: label };
    setSelections(next);

    if (idx + 1 < cards.length) {
      setActiveCardIndex(idx + 1);
    }

    if (cards.every((c) => Boolean(next[c.id]?.trim()))) {
      dispatchDecisions(next);
    }
  };

  const handleCustomSubmit = (card: DiscoveryCard, idx: number) => {
    if (submitted || disabled) return;
    const val = (customDrafts[card.id] ?? "").trim();
    if (!val) return;
    const next = { ...selections, [card.id]: val };
    setSelections(next);

    if (idx + 1 < cards.length) {
      setActiveCardIndex(idx + 1);
    }

    if (cards.every((c) => Boolean(next[c.id]?.trim()))) {
      dispatchDecisions(next);
    }
  };

  useEffect(() => {
    if (submitted || disabled) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      const num = Number(e.key);
      if (num >= 1 && num <= 4) {
        const card = cards[activeCardIndex];
        if (!card) return;
        const opt = card.options[num - 1];
        if (opt) {
          e.preventDefault();
          handleSelectOption(card, opt.label, activeCardIndex);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <div className="flex flex-col gap-3">
      {cards.map((card, cardIdx) => {
        const selected = selections[card.id];
        const isActive = activeCardIndex === cardIdx && !submitted;

        return (
          <motion.section
            key={card.id}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.24,
              delay: reduceMotion ? 0 : cardIdx * 0.05,
              ease: [0.23, 1, 0.32, 1],
            }}
            onClick={() => setActiveCardIndex(cardIdx)}
            className={cn(
              "surface-card flex flex-col gap-3.5 rounded-2xl p-4 transition-[border-color] duration-150 ease-[var(--ease-out)]",
              isActive && "border-[var(--accent-primary)]/45"
            )}
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-balance text-sm font-medium leading-[1.35] text-[var(--text-primary)]">
                  {card.question}
                </h3>
                <span className="shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-well)] px-2 py-0.5 font-mono text-[10px] tabular-nums text-[var(--text-muted)]">
                  {cardIdx + 1} / {cards.length}
                </span>
              </div>
              {card.why ? (
                <p className="text-pretty text-xs leading-[1.45] text-[var(--text-muted)]">
                  {card.why}
                </p>
              ) : null}
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {card.options.map((opt, optIdx) => {
                const isSelected = selected === opt.label;
                return (
                  <button
                    key={`${opt.label}-${optIdx}`}
                    type="button"
                    disabled={submitted || disabled}
                    onClick={() => handleSelectOption(card, opt.label, cardIdx)}
                    className={cn(
                      "hover-lift flex min-h-[52px] items-start gap-2.5 rounded-xl border p-3 text-left disabled:pointer-events-none disabled:opacity-65",
                      isSelected
                        ? "border-[var(--accent-primary)]/70 bg-[var(--accent-primary-soft)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-well)] hover:border-[var(--accent-primary)]/35 hover:bg-[var(--bg-surface)]"
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border font-mono text-[11px] tabular-nums",
                        isSelected
                          ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--primary-foreground)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]"
                      )}
                    >
                      {isSelected ? <Check className="size-3" /> : optIdx + 1}
                    </span>
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <span className="text-xs font-medium text-[var(--text-primary)]">
                        {opt.label}
                      </span>
                      {opt.description ? (
                        <span className="text-pretty text-[11.5px] leading-[1.4] text-[var(--text-muted)]">
                          {opt.description}
                        </span>
                      ) : null}
                    </div>
                  </button>
                );
              })}
            </div>

            {card.allow_other ? (
              <div className="flex items-center gap-2">
                <Input
                  value={customDrafts[card.id] ?? ""}
                  disabled={submitted || disabled}
                  onChange={(e) =>
                    setCustomDrafts((prev) => ({ ...prev, [card.id]: e.target.value }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleCustomSubmit(card, cardIdx);
                    }
                  }}
                  placeholder="Custom direction…"
                  className="h-9 rounded-xl border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs"
                />
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  disabled={submitted || disabled || !(customDrafts[card.id] ?? "").trim()}
                  onClick={() => handleCustomSubmit(card, cardIdx)}
                  className="h-9 rounded-xl px-3"
                >
                  <CornerDownLeft data-icon="inline-start" />
                  Apply
                </Button>
              </div>
            ) : null}
          </motion.section>
        );
      })}

      {cards.length > 1 && answeredCount > 0 && !allAnswered && !submitted ? (
        <div className="flex items-center justify-between px-1 text-xs text-[var(--text-muted)]">
          <span className="font-mono tabular-nums">
            {answeredCount} of {cards.length} selected
          </span>
          <span className="inline-flex items-center gap-1">
            Select remaining to compile
            <ArrowRight className="size-3" />
          </span>
        </div>
      ) : null}
    </div>
  );
}
