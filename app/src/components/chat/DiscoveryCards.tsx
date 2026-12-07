import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, Check, Info } from 'lucide-react'
import type { DiscoveryCard } from '@/lib/frameParser'
import { cn } from '@/lib/utils'

interface DiscoveryCardsProps {
  cards: DiscoveryCard[]
  onSubmitAnswers: (formattedResponse: string) => void
  disabled?: boolean
}

export function DiscoveryCards({
  cards,
  onSubmitAnswers,
  disabled = false,
}: DiscoveryCardsProps) {
  const [selections, setSelections] = useState<Record<string, string>>({})
  const [customInputs, setCustomInputs] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  if (cards.length === 0) return null

  const answeredCount = cards.filter((card) => {
    const val = selections[card.id]
    if (!val) return false
    if (val === '__other__') return Boolean(customInputs[card.id]?.trim())
    return true
  }).length

  const canSubmit = !disabled && !submitted && answeredCount === cards.length

  const handleSubmit = () => {
    if (!canSubmit) return
    const lines = cards.map((card) => {
      const sel = selections[card.id]
      const answer = sel === '__other__' ? customInputs[card.id]?.trim() : sel
      return `• ${card.question} → ${answer}`
    })
    setSubmitted(true)
    onSubmitAnswers(`Selected architectural choices:\n${lines.join('\n')}\n\nProceed and compile the full handoff blueprint.`)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="mt-4 space-y-3"
    >
      {cards.map((card, cardIndex) => {
        const chosen = selections[card.id]
        return (
          <div
            key={card.id}
            className="rounded-2xl border border-border bg-surface/80 p-4 sm:p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-primary/90">
                  Decision {cardIndex + 1} of {cards.length}
                </div>
                <h4 className="mt-1 font-display text-base sm:text-[1.06rem] font-medium text-foreground">
                  {card.question}
                </h4>
              </div>
            </div>

            {card.why && (
              <div className="mt-2 flex items-start gap-1.5 text-xs text-muted-foreground">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground/75" />
                <span>{card.why}</span>
              </div>
            )}

            <div className="mt-3.5 grid gap-2 sm:grid-cols-3">
              {card.options.map((opt) => {
                const isSelected = chosen === opt.label
                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={submitted || disabled}
                    onClick={() =>
                      setSelections((prev) => ({ ...prev, [card.id]: opt.label }))
                    }
                    className={cn(
                      'group flex flex-col items-start rounded-xl border p-3 text-left transition-colors duration-150 active:scale-[0.99]',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      isSelected
                        ? 'border-primary/60 bg-accent text-foreground'
                        : 'border-border bg-canvas/55 text-muted-foreground hover:border-border/90 hover:bg-hover/70 hover:text-foreground',
                      (submitted || disabled) && 'opacity-70 cursor-default'
                    )}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="text-xs font-medium text-foreground">
                        {opt.label}
                      </span>
                      <span
                        className={cn(
                          'flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors',
                          isSelected
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-transparent'
                        )}
                      >
                        {isSelected && <Check className="h-2.5 w-2.5" />}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
                      {opt.description}
                    </p>
                  </button>
                )
              })}
            </div>

            {card.allow_other && (
              <div className="mt-2.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={submitted || disabled}
                    onClick={() =>
                      setSelections((prev) => ({ ...prev, [card.id]: '__other__' }))
                    }
                    className={cn(
                      'rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors',
                      chosen === '__other__'
                        ? 'border-primary/60 bg-accent text-foreground'
                        : 'border-border bg-canvas/40 text-muted-foreground hover:text-foreground'
                    )}
                  >
                    Other...
                  </button>
                  {chosen === '__other__' && (
                    <input
                      type="text"
                      disabled={submitted || disabled}
                      value={customInputs[card.id] || ''}
                      onChange={(e) =>
                        setCustomInputs((prev) => ({
                          ...prev,
                          [card.id]: e.target.value,
                        }))
                      }
                      placeholder="Describe your preference..."
                      className="h-8 flex-1 rounded-lg border border-input bg-canvas px-2.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        )
      })}

      <div className="flex items-center justify-between pt-1">
        <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
          {submitted
            ? 'Choices locked into blueprint'
            : `${answeredCount} / ${cards.length} selected`}
        </span>

        {!submitted && (
          <button
            type="button"
            disabled={!canSubmit}
            onClick={handleSubmit}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium transition-all duration-150',
              'bg-primary text-primary-foreground hover:opacity-95 active:scale-[0.98]',
              'disabled:opacity-35 disabled:pointer-events-none'
            )}
          >
            <span>Continue with choices</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </motion.div>
  )
}
