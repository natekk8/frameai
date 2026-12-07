import { useRef, useState } from 'react'
import { AuiIf, ComposerPrimitive } from '@assistant-ui/react'
import {
  ArrowUp,
  Check,
  ChevronDown,
  Paperclip,
  SlidersHorizontal,
  Square,
  X,
} from 'lucide-react'
import { useStudioStore } from '@/store/useStudioStore'
import {
  MODEL_FAMILIES,
  TARGET_MODELS,
  getTargetModel,
  type ModelFamilyId,
} from '@/lib/adapters'
import type { PromptMode } from '@/lib/frameMockAdapter'
import { ClaudeLogo, GeminiLogo, OpenAILogo } from '@/components/logos'
import { cn } from '@/lib/utils'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'

const MODE_OPTIONS: { id: PromptMode; label: string; hint: string }[] = [
  { id: 'auto', label: 'Auto', hint: 'Adapts naturally to your request' },
  { id: 'discovery', label: 'Discovery', hint: 'Clarify key product decisions first' },
  { id: 'critique', label: 'Critique', hint: 'Review an interface and simplify it' },
  { id: 'blueprint', label: 'Blueprint', hint: 'Write the complete handoff spec now' },
]

function ProviderMark({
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

interface FrameComposerProps {
  centered?: boolean
}

export function FrameComposer({ centered = false }: FrameComposerProps) {
  const {
    selectedTargetModel,
    setSelectedTargetModel,
    promptMode,
    setPromptMode,
  } = useStudioStore()

  const [modelPopoverOpen, setModelPopoverOpen] = useState(false)
  const [modePopoverOpen, setModePopoverOpen] = useState(false)
  const [attachedFile, setAttachedFile] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const currentModel = getTargetModel(selectedTargetModel)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setAttachedFile(file.name)
    }
    e.target.value = ''
  }

  return (
    <ComposerPrimitive.Root
      className={cn(
        'apple-composer group relative w-full rounded-[24px] border border-border/90 transition-[border-color,box-shadow] duration-200',
        'focus-within:border-primary/45',
        centered ? 'max-w-[660px]' : 'max-w-[740px] mx-auto',
      )}
    >
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileChange}
        className="hidden"
        aria-hidden="true"
      />

      {attachedFile && (
        <div className="px-4 pt-3.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-canvas/80 px-3 py-1 text-[12px] text-foreground">
            <Paperclip className="h-3 w-3 text-primary" />
            <span className="max-w-[220px] truncate">{attachedFile}</span>
            <button
              type="button"
              onClick={() => setAttachedFile(null)}
              className="ml-0.5 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Remove attachment"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        </div>
      )}

      <div className="px-4 sm:px-5 pt-3.5 sm:pt-4 pb-2">
        <ComposerPrimitive.Input
          rows={centered ? 2 : 1}
          placeholder="Describe what you want to design or build..."
          className="max-h-48 w-full resize-none bg-transparent text-[15px] leading-relaxed text-foreground placeholder:text-muted-foreground/65 focus:outline-none"
        />
      </div>

      <div className="flex items-center justify-between gap-2 px-3 sm:px-3.5 pb-2.5 sm:pb-3 pt-1">
        <div className="flex items-center gap-1 min-w-0">
          {/* Target Coding Model Selector */}
          <Popover open={modelPopoverOpen} onOpenChange={setModelPopoverOpen}>
            <PopoverTrigger
              className={cn(
                'inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-border/80 bg-canvas/65 px-2.5 sm:px-3 py-1.5 text-xs font-medium text-foreground',
                'hover:bg-hover active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              )}
            >
              <ProviderMark
                family={currentModel.family}
                className="size-3.5 shrink-0"
              />
              <span className="truncate max-w-[110px] sm:max-w-[150px]">{currentModel.name}</span>
              <ChevronDown className="h-3 w-3 text-muted-foreground shrink-0" />
            </PopoverTrigger>
            <PopoverContent
              align="start"
              sideOffset={10}
              className="w-[min(288px,calc(100vw-2rem))] rounded-[20px] p-2 bg-popover/95 backdrop-blur-2xl border-border shadow-lg"
            >
              <div className="px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground">
                Target model
              </div>
              <div className="max-h-[320px] overflow-y-auto space-y-3 pr-0.5">
                {MODEL_FAMILIES.map((family) => {
                  const models = TARGET_MODELS.filter(
                    (m) => m.family === family.id,
                  )
                  return (
                    <div key={family.id}>
                      <div className="flex items-center gap-1.5 px-2.5 pb-1 text-[11px] font-medium text-muted-foreground/80">
                        <ProviderMark
                          family={family.id}
                          className="size-3 shrink-0"
                        />
                        <span>{family.label}</span>
                      </div>
                      <div className="space-y-0.5">
                        {models.map((m) => {
                          const active = m.id === selectedTargetModel
                          return (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => {
                                setSelectedTargetModel(m.id)
                                setModelPopoverOpen(false)
                              }}
                              className={cn(
                                'flex w-full items-center justify-between gap-2 rounded-[12px] px-2.5 py-2 text-left transition-colors',
                                active
                                  ? 'bg-accent text-foreground'
                                  : 'text-muted-foreground hover:bg-hover hover:text-foreground',
                              )}
                            >
                              <div className="min-w-0">
                                <div className="text-[12.5px] font-medium text-foreground">
                                  {m.name}
                                </div>
                                <div className="truncate text-[11px] text-muted-foreground">
                                  {m.style}
                                </div>
                              </div>
                              {active && (
                                <Check className="h-3.5 w-3.5 shrink-0 text-primary" />
                              )}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            </PopoverContent>
          </Popover>

          {/* Mode Selector */}
          <Popover open={modePopoverOpen} onOpenChange={setModePopoverOpen}>
            <PopoverTrigger
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-muted-foreground',
                'hover:bg-hover hover:text-foreground active:scale-[0.98] transition-all duration-150',
              )}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>
                {MODE_OPTIONS.find((o) => o.id === promptMode)?.label}
              </span>
            </PopoverTrigger>
            <PopoverContent
              align="start"
              sideOffset={10}
              className="w-[248px] rounded-[20px] p-1.5 bg-popover/95 backdrop-blur-2xl border-border shadow-lg"
            >
              {MODE_OPTIONS.map((opt) => {
                const active = opt.id === promptMode
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setPromptMode(opt.id)
                      setModePopoverOpen(false)
                    }}
                    className={cn(
                      'flex w-full items-start justify-between gap-2 rounded-[12px] px-3 py-2 text-left transition-colors',
                      active
                        ? 'bg-accent text-foreground'
                        : 'hover:bg-hover text-muted-foreground hover:text-foreground',
                    )}
                  >
                    <div>
                      <div className="text-xs font-medium text-foreground">
                        {opt.label}
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        {opt.hint}
                      </div>
                    </div>
                    {active && (
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    )}
                  </button>
                )
              })}
            </PopoverContent>
          </Popover>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Attach file"
            aria-label="Attach file"
            className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-hover hover:text-foreground active:scale-95 transition-all"
          >
            <Paperclip className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Circular Apple Send / Stop */}
        <div className="flex items-center">
          <AuiIf condition={(s) => !s.thread.isRunning}>
            <ComposerPrimitive.Send
              aria-label="Send prompt"
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground',
                'hover:opacity-92 active:scale-[0.94] transition-all duration-150',
                'disabled:opacity-25 disabled:pointer-events-none',
              )}
            >
              <ArrowUp className="h-4 w-4 stroke-[2.25]" />
            </ComposerPrimitive.Send>
          </AuiIf>

          <AuiIf condition={(s) => s.thread.isRunning}>
            <ComposerPrimitive.Cancel
              aria-label="Stop generation"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/40 bg-accent text-primary hover:bg-primary hover:text-primary-foreground active:scale-95 transition-all"
            >
              <Square className="h-3 w-3 fill-current" />
            </ComposerPrimitive.Cancel>
          </AuiIf>
        </div>
      </div>
    </ComposerPrimitive.Root>
  )
}
