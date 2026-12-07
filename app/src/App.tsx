import { useEffect, useMemo, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AssistantRuntimeProvider, useLocalRuntime } from '@assistant-ui/react'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import { StudioProvider, useStudioStore } from '@/store/useStudioStore'
import { createFrameMockAdapter } from '@/lib/frameMockAdapter'
import { OnboardingScreen } from '@/components/onboarding/OnboardingScreen'
import { Sidebar } from '@/components/layout/Sidebar'
import { CommandPalette } from '@/components/layout/CommandPalette'
import { FrameThread } from '@/components/chat/FrameThread'
import { BlueprintPanel } from '@/components/chat/BlueprintPanel'

function ThreadRuntimeHost({ threadId }: { threadId: string }) {
  const { selectedTargetModel, promptMode } = useStudioStore()
  const modelRef = useRef(selectedTargetModel)
  const modeRef = useRef(promptMode)

  useEffect(() => {
    modelRef.current = selectedTargetModel
    modeRef.current = promptMode
  }, [selectedTargetModel, promptMode])

  const adapter = useMemo(
    () =>
      createFrameMockAdapter({
        getTargetModelId: () => modelRef.current,
        getPromptMode: () => modeRef.current,
      }),
    [],
  )

  const runtime = useLocalRuntime(adapter)

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <FrameThread threadId={threadId} />
    </AssistantRuntimeProvider>
  )
}

function FrameStudioApp() {
  const {
    hasCompletedOnboarding,
    selectedTargetModel,
    completeOnboarding,
    activeThreadId,
    sidebarOpen,
    setSidebarOpen,
    mobileSidebarOpen,
    setMobileSidebarOpen,
    activeBlueprint,
    setActiveBlueprint,
  } = useStudioStore()

  return (
    <AnimatePresence mode="wait">
      {!hasCompletedOnboarding ? (
        <motion.div
          key="onboarding"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.992 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full"
        >
          <OnboardingScreen
            initialModel={selectedTargetModel}
            onComplete={completeOnboarding}
          />
        </motion.div>
      ) : (
        <motion.div
          key="studio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="flex h-full w-full overflow-hidden bg-canvas"
        >
          {/* Desktop Collapsible Left Sidebar */}
          <AnimatePresence initial={false}>
            {sidebarOpen && (
              <motion.div
                key="desktop-sidebar"
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 260, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="hidden lg:block h-full overflow-hidden shrink-0"
              >
                <Sidebar onCollapse={() => setSidebarOpen(false)} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile Drawer Sidebar */}
          <Sheet open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
            <SheetContent
              side="left"
              className="w-[264px] p-0 border-r border-sidebar-border bg-sidebar"
            >
              <Sidebar className="w-full border-r-0" />
            </SheetContent>
          </Sheet>

          {/* Main Thread Canvas (remounts cleanly per threadId for fresh LocalRuntime) */}
          <ThreadRuntimeHost key={activeThreadId} threadId={activeThreadId} />

          {/* Desktop Right-Hand Blueprint Inspector — width-animated so center glides smoothly */}
          <AnimatePresence initial={false}>
            {activeBlueprint && (
              <motion.div
                key="desktop-blueprint"
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 496, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="hidden lg:flex h-full overflow-hidden shrink-0"
              >
                <BlueprintPanel
                  artifact={activeBlueprint}
                  onClose={() => setActiveBlueprint(null)}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile Blueprint Sheet */}
          <Sheet
            open={Boolean(activeBlueprint) && typeof window !== 'undefined' && window.innerWidth < 1024}
            onOpenChange={(open) => {
              if (!open) setActiveBlueprint(null)
            }}
          >
            <SheetContent side="right" className="w-full sm:max-w-[480px] p-0 border-l border-border bg-surface">
              {activeBlueprint && (
                <BlueprintPanel
                  artifact={activeBlueprint}
                  onClose={() => setActiveBlueprint(null)}
                />
              )}
            </SheetContent>
          </Sheet>

          {/* Global Studio Overlays */}
          <CommandPalette />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <TooltipProvider>
      <StudioProvider>
        <FrameStudioApp />
      </StudioProvider>
    </TooltipProvider>
  )
}
