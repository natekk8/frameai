import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import {
  AuiIf,
  ThreadPrimitive,
  useAui,
  useAuiState,
} from '@assistant-ui/react'
import {
  ArrowDown,
  Menu,
  PanelLeftOpen,
  PanelRightOpen,
} from 'lucide-react'
import { pickNextGreeting, STARTER_PROMPTS } from '@/lib/greetings'
import { useStudioStore } from '@/store/useStudioStore'
import { VoiceOrb } from '@/components/voice'
import { FrameComposer } from './FrameComposer'
import { AssistantMessage, UserMessage } from './FrameMessage'
import { cn } from '@/lib/utils'

interface FrameThreadProps {
  threadId: string
}

export function FrameThread({ threadId }: FrameThreadProps) {
  const aui = useAui()
  const {
    sidebarOpen,
    setSidebarOpen,
    setMobileSidebarOpen,
    activeProjectId,
    projects,
    threads,
    renameThread,
    activeBlueprint,
    setActiveBlueprint,
  } = useStudioStore()

  const [greeting, setGreeting] = useState<string>(() => pickNextGreeting())

  useEffect(() => {
    setGreeting((prev) => pickNextGreeting(prev))
  }, [threadId])

  const messages = useAuiState((s) => s.thread.messages)
  const currentThread = threads.find((t) => t.id === threadId)
  const activeProject = projects.find((p) => p.id === activeProjectId)

  useEffect(() => {
    if (
      currentThread &&
      currentThread.title === 'New Frame' &&
      messages.length > 0
    ) {
      const firstUser = messages.find((m) => m.role === 'user')
      if (firstUser) {
        const text = firstUser.content
          .filter((p): p is { type: 'text'; text: string } => p.type === 'text')
          .map((p) => p.text)
          .join(' ')
          .trim()
        if (text) {
          const shortTitle = text.length > 42 ? `${text.slice(0, 42).trim()}…` : text
          renameThread(threadId, shortTitle)
        }
      }
    }
  }, [messages, currentThread, threadId, renameThread])

  const handleStarterClick = (prompt: string) => {
    aui.thread.append({
      role: 'user',
      content: [{ type: 'text', text: prompt }],
    })
  }

  return (
    <ThreadPrimitive.Root className="relative flex h-full min-w-0 flex-1 flex-col bg-canvas">
      {/* Whisper-quiet Apple Top Bar */}
      <header className="flex h-14 shrink-0 items-center justify-between gap-2 px-4 sm:px-6">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(true)}
            aria-label="Open navigation"
            className="flex lg:hidden h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-hover hover:text-foreground transition-colors active:scale-95"
          >
            <Menu className="h-4 w-4" />
          </button>

          {!sidebarOpen && (
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Show sidebar"
              title="Show sidebar"
              className="hidden lg:flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-hover hover:text-foreground transition-colors active:scale-95"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          )}

          {(activeProject || (currentThread && currentThread.title !== 'New Frame')) && (
            <div className="flex items-center gap-1.5 text-[13px] text-muted-foreground min-w-0">
              {activeProject && (
                <>
                  <span className="truncate font-medium text-foreground/85">
                    {activeProject.name}
                  </span>
                  <span className="opacity-40">/</span>
                </>
              )}
              {currentThread && currentThread.title !== 'New Frame' && (
                <span className="truncate">{currentThread.title}</span>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {activeBlueprint && (
            <button
              type="button"
              onClick={() => setActiveBlueprint(activeBlueprint)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-elevated px-3 py-1.5 text-xs font-medium text-foreground hover:bg-hover active:scale-[0.98] transition-all"
            >
              <PanelRightOpen className="h-3.5 w-3.5 text-primary" />
              <span className="hidden sm:inline">Inspector</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Viewport */}
      <ThreadPrimitive.Viewport className="relative flex flex-1 flex-col overflow-y-auto px-4 sm:px-6">
        {/* EMPTY STATE — Apple Restraint + Official WebGL2 VoiceOrb */}
        <AuiIf condition={(s) => s.thread.isEmpty}>
          <div className="mx-auto flex w-full max-w-[680px] flex-1 flex-col items-center justify-center pb-14 pt-4">
            <motion.div
              key={greeting}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', bounce: 0, duration: 0.45 }}
              className="flex flex-col items-center text-center mb-9"
            >
              <VoiceOrb
                variant="terracotta"
                state="idle"
                className="size-20 mb-5"
              />
              <h1
                className="font-display font-normal tracking-tight text-foreground text-balance"
                style={{ fontSize: 'clamp(1.9rem, 2.6vw + 1rem, 2.85rem)', lineHeight: 1.12 }}
              >
                {greeting}
              </h1>
            </motion.div>

            <FrameComposer centered />

            {/* Quiet Starter Suggestions */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', bounce: 0, duration: 0.45, delay: 0.06 }}
              className="mt-6 grid w-full max-w-[660px] grid-cols-1 gap-2 sm:grid-cols-2"
            >
              {STARTER_PROMPTS.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => handleStarterClick(item.prompt)}
                  className={cn(
                    'group flex flex-col items-start rounded-[18px] border border-border/70 bg-surface/40 px-4 py-3 text-left transition-all duration-150 active:scale-[0.985]',
                    'hover:border-border hover:bg-surface/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                  )}
                >
                  <span className="text-[13px] font-medium text-foreground/95">
                    {item.title}
                  </span>
                  <span className="mt-0.5 text-[12px] text-muted-foreground">
                    {item.subtitle}
                  </span>
                </button>
              ))}
            </motion.div>
          </div>
        </AuiIf>

        {/* ACTIVE CONVERSATION STREAM */}
        <AuiIf condition={(s) => !s.thread.isEmpty}>
          <div className="mx-auto w-full max-w-[740px] flex-1 pt-2 pb-12">
            <ThreadPrimitive.Messages>
              {({ message }) =>
                message.role === 'user' ? <UserMessage /> : <AssistantMessage />
              }
            </ThreadPrimitive.Messages>
          </div>

          <ThreadPrimitive.ViewportFooter className="sticky bottom-0 mx-auto w-full max-w-[740px] bg-gradient-to-t from-canvas via-canvas/95 to-transparent pt-6 pb-4">
            <ThreadPrimitive.ScrollToBottom
              aria-label="Scroll to bottom"
              className="absolute -top-8 left-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-elevated/95 backdrop-blur-md text-muted-foreground hover:text-foreground shadow-sm transition-all disabled:hidden"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </ThreadPrimitive.ScrollToBottom>

            <FrameComposer />
          </ThreadPrimitive.ViewportFooter>
        </AuiIf>
      </ThreadPrimitive.Viewport>
    </ThreadPrimitive.Root>
  )
}
