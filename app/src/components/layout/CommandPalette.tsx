import { useEffect } from 'react'
import {
  Cpu,
  Folder,
  MessageSquare,
  Moon,
  Plus,
  RotateCcw,
  Sun,
} from 'lucide-react'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command'
import { useStudioStore } from '@/store/useStudioStore'
import { TARGET_MODELS } from '@/lib/adapters'

export function CommandPalette() {
  const {
    commandOpen,
    setCommandOpen,
    projects,
    threads,
    theme,
    createNewThread,
    selectThread,
    selectProject,
    setSelectedTargetModel,
    toggleTheme,
    replayOnboarding,
  } = useStudioStore()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommandOpen(!commandOpen)
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'n') {
        e.preventDefault()
        createNewThread()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [commandOpen, setCommandOpen, createNewThread])

  const run = (fn: () => void) => {
    setCommandOpen(false)
    fn()
  }

  return (
    <CommandDialog open={commandOpen} onOpenChange={setCommandOpen}>
      <CommandInput placeholder="Jump to frame, project, target model, or action..." />
      <CommandList>
        <CommandEmpty>No matching frames or commands.</CommandEmpty>

        <CommandGroup heading="Studio Actions">
          <CommandItem onSelect={() => run(() => createNewThread())}>
            <Plus className="mr-2 h-4 w-4 text-primary" />
            <span>New Frame</span>
          </CommandItem>
          <CommandItem onSelect={() => run(toggleTheme)}>
            {theme === 'dark' ? (
              <Sun className="mr-2 h-4 w-4" />
            ) : (
              <Moon className="mr-2 h-4 w-4" />
            )}
            <span>Switch to {theme === 'dark' ? 'Warm Paper Light' : 'Obsidian Dark'}</span>
          </CommandItem>
          <CommandItem onSelect={() => run(replayOnboarding)}>
            <RotateCcw className="mr-2 h-4 w-4" />
            <span>Replay WebGPU Onboarding</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Projects">
          {projects.map((p) => (
            <CommandItem key={p.id} onSelect={() => run(() => selectProject(p.id))}>
              <Folder className="mr-2 h-4 w-4 text-primary/80" />
              <span>{p.name}</span>
              <span className="ml-auto font-mono text-[10px] text-muted-foreground">
                {p.targetModel}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Recent Frames">
          {threads.slice(0, 6).map((t) => (
            <CommandItem key={t.id} onSelect={() => run(() => selectThread(t.id))}>
              <MessageSquare className="mr-2 h-4 w-4 opacity-70" />
              <span className="truncate">{t.title}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Switch Target Coding Model">
          {TARGET_MODELS.map((m) => (
            <CommandItem
              key={m.id}
              onSelect={() => run(() => setSelectedTargetModel(m.id))}
            >
              <Cpu className="mr-2 h-4 w-4 opacity-70" />
              <span>{m.name}</span>
              <span className="ml-auto text-[11px] text-muted-foreground">
                {m.familyLabel}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
