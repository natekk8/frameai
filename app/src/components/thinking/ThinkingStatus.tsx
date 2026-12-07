import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronRight } from 'lucide-react'
import { ThinkingIndicator } from '@/components/thinking-indicator'
import { TypingIndicator } from '@/components/typing-indicator'
import { cn } from '@/lib/utils'

const THINKING_PHASES = [
  'Framing',
  'Mapping core loop',
  'Auditing contrast',
  'Checking anti-patterns',
  'Shaping layout grid',
  'Calibrating OKLCH',
  'Compiling blueprint',
]

interface ThinkingStatusProps {
  thinkContent: string
  isThinking: boolean
  isStreamingHandoff?: boolean
}

export function ThinkingStatus({
  thinkContent,
  isThinking,
  isStreamingHandoff = false,
}: ThinkingStatusProps) {
  const [expanded, setExpanded] = useState(false)
  const [phaseIdx, setPhaseIdx] = useState(0)
  const [elapsedMs, setElapsedMs] = useState(0)

  const active = isThinking || isStreamingHandoff

  useEffect(() => {
    if (!active) return
    const startedAt = Date.now()
    setPhaseIdx(isStreamingHandoff ? 6 : 0)

    const phaseTimer = window.setInterval(() => {
      setPhaseIdx((prev) => (prev + 1) % THINKING_PHASES.length)
    }, 1150)

    const clockTimer = window.setInterval(() => {
      setElapsedMs(Date.now() - startedAt)
    }, 120)

    return () => {
      window.clearInterval(phaseTimer)
      window.clearInterval(clockTimer)
    }
  }, [active, isStreamingHandoff])

  if (!thinkContent && !active) return null

  const secondsLabel = elapsedMs > 0 ? `${(elapsedMs / 1000).toFixed(1)}s` : '2.1s'
  const currentVerb = isStreamingHandoff ? 'Compiling blueprint' : THINKING_PHASES[phaseIdx]

  return (
    <div className="mb-3">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className={cn(
          'group inline-flex items-center gap-2 rounded-full px-1 py-0.5 text-left transition-colors duration-150',
          'hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
        )}
      >
        {active ? (
          <div className="inline-flex items-center gap-2">
            <ThinkingIndicator
              label={currentVerb}
              elapsed={secondsLabel}
              className="text-[13px]"
            />
            <TypingIndicator variant="bare" className="scale-75 opacity-70" />
          </div>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground group-hover:text-foreground transition-colors">
            <span>Thought for</span>
            <span className="font-mono text-xs tabular-nums">{secondsLabel}</span>
          </span>
        )}

        <ChevronRight
          className={cn(
            'h-3.5 w-3.5 text-muted-foreground/60 transition-transform duration-200',
            expanded && 'rotate-90'
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {expanded && thinkContent && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.32 }}
            className="overflow-hidden"
          >
            <div className="mt-2 rounded-2xl border border-border/70 bg-surface/60 px-4 py-3 text-xs leading-relaxed text-muted-foreground font-mono whitespace-pre-wrap">
              {thinkContent}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
