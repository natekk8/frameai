import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
import {
  ActionBarPrimitive,
  MessagePrimitive,
  useAui,
  useAuiState,
} from '@assistant-ui/react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Check, Copy, RefreshCw } from 'lucide-react'
import {
  extractTokensFromPrompt,
  parseFrameMessage,
  type BlueprintArtifact,
} from '@/lib/frameParser'
import { useStudioStore } from '@/store/useStudioStore'
import { VoiceOrb } from '@/components/voice'
import { ArtifactCard } from '@/components/artifact-card'
import { ThinkingStatus } from '@/components/thinking/ThinkingStatus'
import { DiscoveryCards } from './DiscoveryCards'
import { cn } from '@/lib/utils'

export function UserMessage() {
  const [copied, setCopied] = useState(false)

  const text = useAuiState((s) =>
    s.message.content
      .filter((p): p is { type: 'text'; text: string } => p.type === 'text')
      .map((p) => p.text)
      .join('\n'),
  )

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      // ignore
    }
  }

  return (
    <MessagePrimitive.Root asChild>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="group flex flex-col items-end gap-1.5 py-2.5"
      >
        <div className="max-w-[82%] sm:max-w-[74%] rounded-[22px] border border-border/80 bg-elevated px-4 py-2.5 text-[15px] leading-relaxed text-foreground whitespace-pre-wrap break-words">
          {text}
        </div>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150 pr-1.5">
          <button
            type="button"
            onClick={handleCopy}
            title="Copy"
            className="flex h-6 w-6 items-center justify-center rounded-full text-muted-foreground hover:bg-hover hover:text-foreground transition-colors"
          >
            {copied ? (
              <Check className="h-3 w-3 text-primary" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
          </button>
        </div>
      </motion.div>
    </MessagePrimitive.Root>
  )
}

export function AssistantMessage() {
  const aui = useAui()
  const { selectedTargetModel, setActiveBlueprint, activeBlueprint } =
    useStudioStore()
  const [copied, setCopied] = useState(false)
  const autoOpenedRef = useRef(false)

  const messageId = useAuiState((s) => s.message.id)
  const isRunning = useAuiState((s) => s.message.status?.type === 'running')
  const rawText = useAuiState((s) =>
    s.message.content
      .filter((p): p is { type: 'text'; text: string } => p.type === 'text')
      .map((p) => p.text)
      .join('\n'),
  )

  const parsed = useMemo(
    () => parseFrameMessage(rawText, isRunning),
    [rawText, isRunning],
  )

  const blueprintArtifact = useMemo<BlueprintArtifact | null>(() => {
    if (!parsed.handoffPrompt) return null
    return {
      id: `bp-${messageId}`,
      title: parsed.blueprintTitle,
      targetModel: selectedTargetModel,
      rawPrompt: parsed.handoffPrompt,
      tokens: extractTokensFromPrompt(parsed.handoffPrompt),
      createdAt: 0,
    }
  }, [parsed.handoffPrompt, parsed.blueprintTitle, messageId, selectedTargetModel])

  useEffect(() => {
    if (blueprintArtifact && !isRunning && !autoOpenedRef.current) {
      autoOpenedRef.current = true
      setActiveBlueprint(blueprintArtifact)
    }
  }, [blueprintArtifact, isRunning, setActiveBlueprint])

  const handleSubmitDiscovery = (formattedResponse: string) => {
    aui.thread.append({
      role: 'user',
      content: [{ type: 'text', text: formattedResponse }],
    })
  }

  const handleCopyBody = async () => {
    const toCopy = parsed.handoffPrompt || parsed.bodyMarkdown || rawText
    try {
      await navigator.clipboard.writeText(toCopy)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      // ignore
    }
  }

  const isThisBlueprintOpen =
    blueprintArtifact && activeBlueprint?.id === blueprintArtifact.id

  const wordCount = parsed.handoffPrompt
    ? parsed.handoffPrompt.split(/\s+/).filter(Boolean).length
    : 0

  return (
    <MessagePrimitive.Root asChild>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="group flex items-start gap-3.5 py-3.5"
      >
        <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center">
          {isRunning ? (
            <VoiceOrb
              variant="terracotta"
              state="speaking"
              volume={0.35}
              interactive={false}
              className="size-7"
            />
          ) : (
            <span
              aria-hidden="true"
              className="logo-frame text-[17px] leading-none text-primary select-none"
            >
              F
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <ThinkingStatus
            thinkContent={parsed.thinkContent}
            isThinking={
              parsed.isThinking ||
              (isRunning && !parsed.bodyMarkdown && !parsed.handoffPrompt)
            }
            isStreamingHandoff={parsed.isStreamingHandoff}
          />

          {parsed.bodyMarkdown && (
            <div className="frame-prose">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {parsed.bodyMarkdown}
              </ReactMarkdown>
            </div>
          )}

          {parsed.discoveryCards.length > 0 && (
            <DiscoveryCards
              cards={parsed.discoveryCards}
              onSubmitAnswers={handleSubmitDiscovery}
              disabled={isRunning}
            />
          )}

          {blueprintArtifact && (
            <div className="mt-4">
              <ArtifactCard
                title={blueprintArtifact.title}
                meta={`${blueprintArtifact.targetModel} · ${wordCount} words`}
                generating={parsed.isStreamingHandoff}
                words={wordCount}
                role="button"
                tabIndex={0}
                onClick={() => setActiveBlueprint(blueprintArtifact)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setActiveBlueprint(blueprintArtifact)
                  }
                }}
                className={cn(
                  'max-w-md cursor-pointer border-border/80 bg-surface/85 hover:bg-elevated',
                  isThisBlueprintOpen && 'border-primary/50 bg-accent/50',
                )}
              />
            </div>
          )}

          {!isRunning && (
            <ActionBarPrimitive.Root className="mt-2.5 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
              <button
                type="button"
                onClick={handleCopyBody}
                title="Copy response"
                className="inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[11px] text-muted-foreground hover:bg-hover hover:text-foreground transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-primary" />
                    <span className="text-primary">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <ActionBarPrimitive.Reload
                title="Regenerate"
                className="inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[11px] text-muted-foreground hover:bg-hover hover:text-foreground transition-colors"
              >
                <RefreshCw className="h-3 w-3" />
                <span>Retry</span>
              </ActionBarPrimitive.Reload>
            </ActionBarPrimitive.Root>
          )}
        </div>
      </motion.div>
    </MessagePrimitive.Root>
  )
}
