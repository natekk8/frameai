import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Check } from 'lucide-react'
import {
  MODEL_FAMILIES,
  TARGET_MODELS,
  getTargetModel,
  type ModelFamilyId,
} from '@/lib/adapters'
import { VoiceOrb } from '@/components/voice'
import { ClaudeLogo, GeminiLogo, OpenAILogo } from '@/components/logos'
import { cn } from '@/lib/utils'

interface OnboardingScreenProps {
  initialModel: string
  onComplete: (chosenModel: string) => void
}

const SETUP_STEPS = [
  'Preparing Frame 1 Preview',
  'Calibrating model adapter',
  'Warming local workspace',
] as const

function FamilyIcon({
  family,
  className,
}: {
  family: ModelFamilyId
  className?: string
}) {
  if (family === 'anthropic_claude_5') return <ClaudeLogo className={className} />
  if (family === 'google_gemini') return <GeminiLogo className={className} />
  return <OpenAILogo className={className} />
}

export function OnboardingScreen({
  initialModel,
  onComplete,
}: OnboardingScreenProps) {
  const resolvedInitial = getTargetModel(initialModel)
  const [step, setStep] = useState<'welcome' | 'preparing'>('welcome')
  const [selectedFamily, setSelectedFamily] = useState<ModelFamilyId>(
    resolvedInitial.family,
  )
  const [selectedModel, setSelectedModel] = useState<string>(resolvedInitial.id)
  const [progress, setProgress] = useState(0)

  const familyModels = TARGET_MODELS.filter((m) => m.family === selectedFamily)

  const handleFamilySelect = (family: ModelFamilyId) => {
    setSelectedFamily(family)
    const first = TARGET_MODELS.find((m) => m.family === family)
    if (first) setSelectedModel(first.id)
  }

  const startPreparation = () => {
    setProgress(0)
    setStep('preparing')
  }

  useEffect(() => {
    if (step !== 'preparing') return

    const startTime = performance.now()
    const totalDuration = 2600
    let rafId = 0
    let finishTimeout = 0

    const tick = (now: number) => {
      const elapsed = now - startTime
      const ratio = Math.min(1, elapsed / totalDuration)
      const eased = 1 - Math.pow(1 - ratio, 2.4)
      setProgress(Math.min(100, eased * 100))

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        finishTimeout = window.setTimeout(() => onComplete(selectedModel), 320)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      window.clearTimeout(finishTimeout)
    }
  }, [step, selectedModel, onComplete])

  const activeStageIndex = progress < 38 ? 0 : progress < 78 ? 1 : 2
  const chosenModelObj = getTargetModel(selectedModel)

  return (
    <div className="relative flex min-h-full w-full items-center justify-center overflow-y-auto bg-canvas px-4 py-8 sm:px-6 sm:py-12">
      <div className="relative z-10 w-full max-w-[464px]">
        <AnimatePresence mode="wait">
          {step === 'welcome' ? (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 12, scale: 0.988 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.988 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="apple-glass rounded-[26px] sm:rounded-[30px] border border-border px-5 py-7 sm:px-9 sm:py-10"
            >
              <div className="flex flex-col items-center text-center">
                <VoiceOrb
                  variant="terracotta"
                  state="idle"
                  className="size-24 sm:size-[104px] mb-2"
                  ariaLabel="Interactive Frame orb"
                />
                <h1 className="logo-frame text-[2.35rem] sm:text-[2.65rem] leading-none text-foreground">
                  Frame
                </h1>
                <p className="mt-2 text-[12.5px] font-medium text-muted-foreground">
                  Frame 1 Preview
                </p>
                <p className="mt-2 max-w-[320px] text-[13.5px] sm:text-[14px] leading-relaxed text-muted-foreground/90">
                  Choose the default model Frame will write blueprints for.
                </p>
              </div>

              {/* Apple-style Segmented Provider Control */}
              <div className="mt-6 sm:mt-7">
                <div className="relative grid grid-cols-3 gap-1 rounded-[14px] bg-canvas/80 p-1 border border-border/80">
                  {MODEL_FAMILIES.map((fam) => {
                    const active = selectedFamily === fam.id
                    return (
                      <button
                        key={fam.id}
                        type="button"
                        onClick={() => handleFamilySelect(fam.id)}
                        className={cn(
                          'relative z-10 flex items-center justify-center gap-1.5 sm:gap-2 rounded-[10px] py-2 text-[12.5px] sm:text-[13px] font-medium transition-colors duration-200',
                          active
                            ? 'text-foreground'
                            : 'text-muted-foreground hover:text-foreground/90',
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="onboarding-provider-pill"
                            transition={{
                              type: 'spring',
                              stiffness: 420,
                              damping: 34,
                            }}
                            className="absolute inset-0 -z-10 rounded-[10px] bg-elevated border border-border/80 shadow-xs"
                          />
                        )}
                        <FamilyIcon
                          family={fam.id}
                          className="size-3.5 shrink-0"
                        />
                        <span>{fam.provider}</span>
                      </button>
                    )
                  })}
                </div>

                {/* Clean Model Selection Grid (2 cols for 4 models, 3 cols on sm+ for 3 Gemini models) */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedFamily}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      'mt-3 grid gap-2',
                      familyModels.length === 3
                        ? 'grid-cols-1 sm:grid-cols-3'
                        : 'grid-cols-2',
                    )}
                  >
                    {familyModels.map((model) => {
                      const active = selectedModel === model.id
                      return (
                        <button
                          key={model.id}
                          type="button"
                          onClick={() => setSelectedModel(model.id)}
                          className={cn(
                            'group flex flex-col items-start rounded-[16px] border px-3.5 py-3 text-left transition-all duration-150 active:scale-[0.985]',
                            active
                              ? 'border-primary/45 bg-accent/70 text-foreground'
                              : 'border-border/75 bg-canvas/45 text-muted-foreground hover:border-border hover:bg-hover/50 hover:text-foreground',
                          )}
                        >
                          <div className="flex w-full items-center justify-between gap-2">
                            <span className="text-[13.5px] font-medium text-foreground">
                              {model.name}
                            </span>
                            <span
                              className={cn(
                                'flex size-4 shrink-0 items-center justify-center rounded-full transition-all duration-200',
                                active
                                  ? 'bg-primary text-primary-foreground scale-100 opacity-100'
                                  : 'scale-75 opacity-0',
                              )}
                            >
                              <Check className="size-2.5 stroke-[2.75]" />
                            </span>
                          </div>
                          <span className="mt-1 text-[11.5px] leading-snug text-muted-foreground">
                            {model.style}
                          </span>
                        </button>
                      )
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-7 flex flex-col items-center gap-2.5">
                <button
                  type="button"
                  onClick={startPreparation}
                  className={cn(
                    'inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-6 text-[14px] font-medium',
                    'bg-primary text-primary-foreground hover:opacity-92 active:scale-[0.985]',
                    'transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  )}
                >
                  <span>Continue with {chosenModelObj.name}</span>
                  <ArrowRight className="size-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onComplete(selectedModel)}
                  className="py-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  Skip setup
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="preparing"
              initial={{ opacity: 0, y: 12, scale: 0.988 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.988 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="apple-glass rounded-[26px] sm:rounded-[30px] border border-border px-6 py-9 sm:p-10"
            >
              <div className="flex flex-col items-center text-center">
                <VoiceOrb
                  variant="terracotta"
                  state={progress >= 100 ? 'idle' : 'speaking'}
                  volume={progress >= 100 ? 0 : 0.32}
                  className="size-24 mb-3"
                />
                <h2 className="font-display text-[1.5rem] sm:text-[1.6rem] font-normal tracking-tight text-foreground">
                  {progress >= 100 ? 'Ready' : SETUP_STEPS[activeStageIndex]}
                </h2>
                <p className="mt-1.5 text-[13px] text-muted-foreground">
                  Frame 1 Preview · {chosenModelObj.name}
                </p>

                <div className="mt-7 w-full max-w-[260px]">
                  <div className="h-1 w-full overflow-hidden rounded-full bg-foreground/[0.08]">
                    <motion.div
                      className="h-full rounded-full bg-primary"
                      initial={{ width: '0%' }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.12, ease: 'linear' }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
