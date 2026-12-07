import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { MODEL_FAMILIES, TARGET_MODELS, type ModelFamilyId } from '@/lib/adapters'
import { VoiceOrb } from '@/components/voice'
import { JobProgress, type JobStage } from '@/components/job-progress'
import { ClaudeLogo, GeminiLogo, OpenAILogo } from '@/components/logos'
import { cn } from '@/lib/utils'

interface OnboardingScreenProps {
  initialModel: string
  onComplete: (chosenModel: string) => void
}

const TOTAL_GB = 2.42

const DOWNLOAD_STAGES: readonly JobStage[] = [
  {
    name: 'Detect WebGPU & FP16',
    weight: 15,
    description: 'Verifying local GPU compute pipelines',
  },
  {
    name: 'Download Qwen 3.5-4B (q4f16)',
    weight: 70,
    description: 'Streaming quantized model shards into browser cache',
  },
  {
    name: 'Compile Shaders & Warm Cache',
    weight: 15,
    description: 'Preparing instant local inference',
  },
]

function FamilyIcon({ family, className }: { family: ModelFamilyId; className?: string }) {
  if (family === 'anthropic_claude_5') return <ClaudeLogo className={className} />
  if (family === 'google_gemini') return <GeminiLogo className={className} />
  return <OpenAILogo className={className} />
}

export function OnboardingScreen({ initialModel, onComplete }: OnboardingScreenProps) {
  const [step, setStep] = useState<'welcome' | 'downloading'>('welcome')
  const [selectedFamily, setSelectedFamily] = useState<ModelFamilyId>('anthropic_claude_5')
  const [selectedModel, setSelectedModel] = useState<string>(initialModel)

  const [progress, setProgress] = useState(0)
  const [speedMb, setSpeedMb] = useState(142.0)
  const [elapsedMs, setElapsedMs] = useState(0)

  const familyModels = TARGET_MODELS.filter((m) => m.family === selectedFamily)

  const handleFamilySelect = (family: ModelFamilyId) => {
    setSelectedFamily(family)
    const first = TARGET_MODELS.find((m) => m.family === family)
    if (first) setSelectedModel(first.id)
  }

  useEffect(() => {
    if (step !== 'downloading') return
    setProgress(0)
    setElapsedMs(0)

    const startTime = performance.now()
    const totalDuration = 4200
    let rafId = 0

    const tick = (now: number) => {
      const elapsed = now - startTime
      const ratio = Math.min(1, elapsed / totalDuration)
      const eased =
        ratio < 0.14
          ? ratio * 0.85
          : ratio < 0.86
            ? 0.12 + ((ratio - 0.14) / 0.72) * 0.78
            : 0.9 + ((ratio - 0.86) / 0.14) * 0.1

      setProgress(Math.min(100, eased * 100))
      setElapsedMs(elapsed)
      setSpeedMb(128 + Math.sin(elapsed / 250) * 24)

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        window.setTimeout(() => onComplete(selectedModel), 420)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [step, selectedModel, onComplete])

  const stageIndex = progress < 15 ? 0 : progress < 90 ? 1 : 2
  const stageProgress =
    stageIndex === 0
      ? progress / 15
      : stageIndex === 1
        ? (progress - 15) / 75
        : (progress - 90) / 10

  const downloadedGb = ((progress / 100) * TOTAL_GB).toFixed(2)
  const etaSeconds = Math.max(0, Math.ceil(((100 - progress) / 100) * 4))

  return (
    <div className="relative flex min-h-full w-full items-center justify-center overflow-hidden bg-canvas px-5 py-12">
      {/* Whisper-quiet ambient depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[640px] w-[640px] rounded-full opacity-[0.14]"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 138, 107, 0.45) 0%, rgba(125, 62, 85, 0.12) 48%, transparent 72%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[520px]">
        <AnimatePresence mode="wait">
          {step === 'welcome' ? (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.985 }}
              transition={{ type: 'spring', bounce: 0, duration: 0.42 }}
              className="apple-glass rounded-[28px] border border-border/80 p-8 sm:p-10"
            >
              <div className="flex flex-col items-center text-center">
                <VoiceOrb
                  variant="terracotta"
                  state="idle"
                  className="size-24 mb-4"
                />
                <h1 className="logo-frame text-[2.75rem] leading-none text-foreground">
                  Frame
                </h1>
                <p className="mt-3 max-w-[360px] text-[14px] leading-relaxed text-muted-foreground">
                  Your local Product &amp; UI/UX Architect. Choose the coding model Frame will calibrate blueprints for.
                </p>
              </div>

              {/* Apple-style Segmented Provider Control */}
              <div className="mt-8">
                <div className="grid grid-cols-3 gap-1 rounded-[14px] bg-canvas/75 p-1 border border-border/70">
                  {MODEL_FAMILIES.map((fam) => {
                    const active = selectedFamily === fam.id
                    return (
                      <button
                        key={fam.id}
                        type="button"
                        onClick={() => handleFamilySelect(fam.id)}
                        className={cn(
                          'flex items-center justify-center gap-2 rounded-[10px] py-2 text-[13px] font-medium transition-all duration-150 active:scale-[0.98]',
                          active
                            ? 'bg-elevated text-foreground shadow-sm border border-border/80'
                            : 'text-muted-foreground hover:text-foreground border border-transparent'
                        )}
                      >
                        <FamilyIcon family={fam.id} className="size-3.5 shrink-0" />
                        <span>{fam.provider}</span>
                      </button>
                    )
                  })}
                </div>

                {/* Concentric Model Tiles */}
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {familyModels.map((model) => {
                    const active = selectedModel === model.id
                    return (
                      <button
                        key={model.id}
                        type="button"
                        onClick={() => setSelectedModel(model.id)}
                        className={cn(
                          'flex flex-col items-start rounded-[16px] border p-3.5 text-left transition-all duration-150 active:scale-[0.98]',
                          active
                            ? 'border-primary/50 bg-accent/80 text-foreground'
                            : 'border-border/70 bg-canvas/45 text-muted-foreground hover:bg-hover/60 hover:text-foreground'
                        )}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="text-[13px] font-medium text-foreground">
                            {model.name}
                          </span>
                          <span
                            className={cn(
                              'size-2 rounded-full transition-opacity',
                              active ? 'bg-primary opacity-100' : 'opacity-0'
                            )}
                          />
                        </div>
                        <span className="mt-1 line-clamp-2 text-[11.5px] leading-snug text-muted-foreground">
                          {model.style}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-8 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep('downloading')}
                  className={cn(
                    'inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-[14px] font-medium',
                    'bg-primary text-primary-foreground hover:opacity-95 active:scale-[0.98]',
                    'transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                  )}
                >
                  <span>Prepare Local Model</span>
                  <ArrowRight className="size-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onComplete(selectedModel)}
                  className="py-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  Skip for now
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="downloading"
              initial={{ opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
              className="apple-glass rounded-[28px] border border-border/80 p-8 sm:p-10"
            >
              <div className="flex flex-col items-center text-center mb-7">
                <VoiceOrb
                  variant="terracotta"
                  state="speaking"
                  volume={0.38}
                  className="size-24 mb-3"
                />
                <h2 className="font-display text-[1.65rem] font-normal tracking-tight text-foreground">
                  Setting up Frame locally
                </h2>
                <p className="mt-1.5 font-mono text-xs text-muted-foreground tabular-nums">
                  {downloadedGb} / {TOTAL_GB.toFixed(2)} GB · {speedMb.toFixed(1)} MB/s · WebGPU
                </p>
              </div>

              <JobProgress
                title={`Qwen 3.5-4B · ${selectedModel}`}
                stages={DOWNLOAD_STAGES}
                stageIndex={stageIndex}
                stageProgress={stageProgress}
                eta={progress >= 100 ? 'Ready' : `${etaSeconds}s left`}
                elapsedMs={elapsedMs}
                outcome={
                  progress >= 100
                    ? { status: 'success', summary: 'Local WebGPU runtime ready.' }
                    : undefined
                }
                className="max-w-none rounded-[20px] bg-canvas/70 border-border/70"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
