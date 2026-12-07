import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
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
  Pencil,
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
    renameProject,
    activeBlueprint,
    setActiveBlueprint,
  } = useStudioStore()

  const [greeting, setGreeting] = useState<string>(() => pickNextGreeting())
  const [editingHeader, setEditingHeader] = useState<
    null | { kind: 'thread' | 'project'; id: string }
  >(null)
  const [headerDraft, setHeaderDraft] = useState('')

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
          const shortTitle =
            text.length > 42 ? `${text.slice(0, 42).trim()}…` : text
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

  const handleOrbClick = () => {
    setGreeting((prev) => pickNextGreeting(prev))
  }

  const commitHeaderEdit = () => {
    if (!editingHeader) return
    const trimmed = headerDraft.trim()
    if (trimmed) {
      if (editingHeader.kind === 'project') {
        renameProject(editingHeader.id, trimmed)
      } else {
        renameThread(editingHeader.id, trimmed)
      }
    }
    setEditingHeader(null)
  }

  return (
    <ThreadPrimitive.Root className="relative flex h-full min-w-0 flex-1 flex-col bg-canvas">
      {/* Quiet Apple Top Bar with Inline Renaming */}
      <header className="flex h-13 sm:h-14 shrink-0 items-center justify-between gap-2 px-3.5 sm:px-6">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(true)}
            aria-label="Open navigation"
            className="flex lg:hidden h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-hover hover:text-foreground transition-colors active:scale-95"
          >
            <Menu className="h-[18px] w-[18px]" />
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

          {(activeProject ||
            (currentThread && currentThread.title !== 'New Frame')) && (
            <div className="flex items-center gap-1.5 text-[13px] text-muted-foreground min-w-0">
              {activeProject && (
                <>
                  {editingHeader?.kind === 'project' &&
                  editingHeader.id === activeProject.id ? (
                    <input
                      type="text"
                      value={headerDraft}
                      onChange={(e) => setHeaderDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') commitHeaderEdit()
                        if (e.key === 'Escape') setEditingHeader(null)
                      }}
                      onBlur={commitHeaderEdit}
                      autoFocus
                      aria-label="Rename active project"
                      className="w-32 sm:w-44 rounded-lg border border-primary/50 bg-elevated px-2 py-0.5 text-[13px] font-medium text-foreground focus:outline-none"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingHeader({
                          kind: 'project',
                          id: activeProject.id,
                        })
                        setHeaderDraft(activeProject.name)
                      }}
                      title="Click to rename project"
                      className="group/title inline-flex items-center gap-1 rounded-md px-1 py-0.5 font-medium text-foreground/85 hover:bg-hover/70 hover:text-foreground transition-colors truncate"
                    >
                      <span className="truncate">{activeProject.name}</span>
                      <Pencil className="h-2.5 w-2.5 opacity-0 group-hover/title:opacity-60 transition-opacity shrink-0" />
                    </button>
                  )}
                  <span className="opacity-35">/</span>
                </>
              )}

              {currentThread && currentThread.title !== 'New Frame' && (
                <>
                  {editingHeader?.kind === 'thread' &&
                  editingHeader.id === currentThread.id ? (
                    <input
                      type="text"
                      value={headerDraft}
                      onChange={(e) => setHeaderDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') commitHeaderEdit()
                        if (e.key === 'Escape') setEditingHeader(null)
                      }}
                      onBlur={commitHeaderEdit}
                      autoFocus
                      aria-label="Rename active chat"
                      className="w-40 sm:w-64 rounded-lg border border-primary/50 bg-elevated px-2 py-0.5 text-[13px] text-foreground focus:outline-none"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingHeader({
                          kind: 'thread',
                          id: currentThread.id,
                        })
                        setHeaderDraft(currentThread.title)
                      }}
                      title="Click to rename chat"
                      className="group/title inline-flex items-center gap-1 rounded-md px-1 py-0.5 hover:bg-hover/70 hover:text-foreground transition-colors truncate"
                    >
                      <span className="truncate">{currentThread.title}</span>
                      <Pencil className="h-2.5 w-2.5 opacity-0 group-hover/title:opacity-60 transition-opacity shrink-0" />
                    </button>
                  )}
                </>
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
              <span className="hidden sm:inline">Blueprint</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Viewport */}
      <ThreadPrimitive.Viewport className="relative flex flex-1 flex-col overflow-y-auto px-4 sm:px-8">
        {/* EMPTY STATE — Claude Warmth + Apple Restraint + Interactive Orb */}
        <AuiIf condition={(s) => s.thread.isEmpty}>
          <div className="mx-auto flex w-full max-w-[680px] flex-1 flex-col items-center justify-center pb-[max(2rem,env(safe-area-inset-bottom))] sm:pb-16 pt-2 sm:pt-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center mb-6 sm:mb-9"
            >
              <VoiceOrb
                variant="terracotta"
                state="idle"
                onClick={handleOrbClick}
                ariaLabel="Tap to refresh prompt idea"
                className="size-20 sm:size-[92px] mb-3 sm:mb-4"
              />

              <div className="min-h-[3rem] sm:min-h-[3.4rem] flex items-center justify-center px-2">
                <AnimatePresence mode="wait">
                  <motion.h1
                    key={greeting}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display font-normal tracking-tight text-foreground text-balance"
                    style={{
                      fontSize: 'clamp(1.65rem, 2.3vw + 0.9rem, 2.6rem)',
                      lineHeight: 1.15,
                    }}
                  >
                    {greeting}
                  </motion.h1>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.div
              layoutId="frame-composer-dock"
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="w-full flex justify-center"
            >
              <FrameComposer centered />
            </motion.div>

            {/* Quiet Starter Suggestions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.44,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 sm:mt-6 grid w-full max-w-[660px] grid-cols-1 gap-2 sm:gap-2.5 sm:grid-cols-2"
            >
              {STARTER_PROMPTS.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => handleStarterClick(item.prompt)}
                  className={cn(
                    'group flex flex-col items-start rounded-[16px] sm:rounded-[18px] border border-border/75 bg-surface/55 px-4 py-3 sm:py-3.5 text-left transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    'hover:border-border hover:bg-surface hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.985]',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  )}
                >
                  <span className="text-[13px] font-medium text-foreground/95">
                    {item.title}
                  </span>
                  <span className="mt-0.5 text-[12px] text-muted-foreground leading-snug">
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

          <ThreadPrimitive.ViewportFooter className="sticky bottom-0 mx-auto w-full max-w-[740px] bg-gradient-to-t from-canvas via-canvas/95 to-transparent pt-5 pb-[max(1rem,env(safe-area-inset-bottom))] sm:pb-5">
            <ThreadPrimitive.ScrollToBottom
              aria-label="Scroll to bottom"
              className="absolute -top-8 left-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-elevated/95 backdrop-blur-md text-muted-foreground hover:text-foreground shadow-sm transition-all disabled:hidden"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </ThreadPrimitive.ScrollToBottom>

            <motion.div
              layoutId="frame-composer-dock"
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              <FrameComposer />
            </motion.div>
          </ThreadPrimitive.ViewportFooter>
        </AuiIf>
      </ThreadPrimitive.Viewport>
    </ThreadPrimitive.Root>
  )
}
