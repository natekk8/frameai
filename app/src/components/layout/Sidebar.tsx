import { useState } from 'react'
import {
  ChevronDown,
  Folder,
  FolderPlus,
  MessageSquare,
  Moon,
  PanelLeftClose,
  Plus,
  Search,
  Sun,
  Trash2,
} from 'lucide-react'
import { useStudioStore } from '@/store/useStudioStore'
import { TARGET_MODELS } from '@/lib/adapters'
import { cn } from '@/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'

interface SidebarProps {
  onCollapse?: () => void
  className?: string
}

export function Sidebar({ onCollapse, className }: SidebarProps) {
  const {
    projects,
    threads,
    activeThreadId,
    activeProjectId,
    theme,
    selectedTargetModel,
    createNewThread,
    selectThread,
    deleteThread,
    selectProject,
    createProject,
    setTheme,
    setCommandOpen,
  } = useStudioStore()

  const [projectsExpanded, setProjectsExpanded] = useState(true)
  const [newProjectOpen, setNewProjectOpen] = useState(false)
  const [projName, setProjName] = useState('')
  const [projDesc, setProjDesc] = useState('')
  const [projModel, setProjModel] = useState(selectedTargetModel)

  // Only list threads that have been named (started) or when there are multiple threads
  const visibleThreads = (
    activeProjectId
      ? threads.filter((t) => t.projectId === activeProjectId)
      : threads
  ).filter((t) => t.title !== 'New Frame' || threads.length > 1)

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault()
    if (!projName.trim()) return
    const created = createProject(projName, projDesc, projModel)
    createNewThread(created.id)
    setProjName('')
    setProjDesc('')
    setNewProjectOpen(false)
  }

  return (
    <aside
      className={cn(
        'flex h-full w-[260px] shrink-0 flex-col border-r border-sidebar-border bg-sidebar/85 backdrop-blur-2xl text-sidebar-foreground select-none',
        className
      )}
    >
      {/* Top Apple-clean Brand Bar */}
      <div className="flex h-14 items-center justify-between px-4">
        <button
          type="button"
          onClick={() => {
            selectProject(null)
            createNewThread(null)
          }}
          className="logo-frame text-[1.4rem] leading-none text-foreground hover:opacity-80 transition-opacity focus-visible:outline-none"
        >
          Frame
        </button>

        {onCollapse && (
          <button
            type="button"
            onClick={onCollapse}
            title="Hide sidebar"
            aria-label="Hide sidebar"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-sidebar-accent hover:text-foreground transition-colors active:scale-95"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Primary Actions */}
      <div className="px-3 pb-3 space-y-1">
        <button
          type="button"
          onClick={() => createNewThread()}
          className={cn(
            'flex w-full items-center justify-between rounded-[12px] bg-elevated/90 border border-border/80 px-3 py-2 text-[13px] font-medium text-foreground',
            'hover:bg-hover active:scale-[0.98] transition-all duration-150',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
          )}
        >
          <span className="flex items-center gap-2">
            <Plus className="h-3.5 w-3.5 text-primary" />
            <span>New Frame</span>
          </span>
          <kbd className="font-mono text-[10px] text-muted-foreground/75">⌘N</kbd>
        </button>

        <button
          type="button"
          onClick={() => setCommandOpen(true)}
          className="flex w-full items-center justify-between rounded-[12px] px-3 py-1.5 text-[13px] text-muted-foreground hover:bg-sidebar-accent hover:text-foreground transition-colors"
        >
          <span className="flex items-center gap-2">
            <Search className="h-3.5 w-3.5" />
            <span>Search</span>
          </span>
          <kbd className="font-mono text-[10px] text-muted-foreground/70">⌘K</kbd>
        </button>
      </div>

      {/* Scrollable Projects + Chats */}
      <ScrollArea className="flex-1 min-h-0 px-3">
        {/* Projects */}
        <div className="py-2">
          <div className="flex items-center justify-between px-1.5 mb-1.5">
            <button
              type="button"
              onClick={() => setProjectsExpanded((v) => !v)}
              className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronDown
                className={cn(
                  'h-3 w-3 transition-transform duration-150',
                  !projectsExpanded && '-rotate-90'
                )}
              />
              <span>Projects</span>
            </button>
            <button
              type="button"
              onClick={() => setNewProjectOpen(true)}
              title="New Project"
              aria-label="New Project"
              className="flex h-5 w-5 items-center justify-center rounded-md text-muted-foreground hover:bg-sidebar-accent hover:text-foreground transition-colors"
            >
              <FolderPlus className="h-3.5 w-3.5" />
            </button>
          </div>

          {projectsExpanded && (
            <div className="space-y-0.5">
              {projects.length === 0 ? (
                <button
                  type="button"
                  onClick={() => setNewProjectOpen(true)}
                  className="flex w-full items-center gap-2 rounded-[10px] px-2 py-2 text-xs text-muted-foreground/75 hover:bg-sidebar-accent/60 hover:text-foreground transition-colors"
                >
                  <Plus className="h-3.5 w-3.5 opacity-70" />
                  <span>Create your first project</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => selectProject(null)}
                    className={cn(
                      'flex w-full items-center justify-between rounded-[10px] px-2.5 py-1.5 text-[13px] transition-colors',
                      activeProjectId === null
                        ? 'bg-sidebar-accent text-foreground font-medium'
                        : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground'
                    )}
                  >
                    <span className="truncate">All Frames</span>
                  </button>

                  {projects.map((project) => {
                    const active = activeProjectId === project.id
                    return (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => selectProject(project.id)}
                        className={cn(
                          'flex w-full items-center gap-2 rounded-[10px] px-2.5 py-1.5 text-[13px] transition-colors',
                          active
                            ? 'bg-accent text-foreground font-medium'
                            : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground'
                        )}
                      >
                        <Folder
                          className={cn(
                            'h-3.5 w-3.5 shrink-0',
                            active ? 'text-primary' : 'text-muted-foreground/70'
                          )}
                        />
                        <span className="truncate">{project.name}</span>
                      </button>
                    )
                  })}
                </>
              )}
            </div>
          )}
        </div>

        {/* Chats */}
        <div className="py-3">
          <div className="px-1.5 mb-1.5 text-[11px] font-medium text-muted-foreground">
            {activeProjectId
              ? projects.find((p) => p.id === activeProjectId)?.name || 'Chats'
              : 'Recents'}
          </div>

          {visibleThreads.length === 0 ? (
            <p className="px-2 py-2 text-xs text-muted-foreground/65">
              Your conversations will appear here.
            </p>
          ) : (
            <div className="space-y-0.5">
              {visibleThreads.map((thread) => {
                const active = thread.id === activeThreadId
                return (
                  <div
                    key={thread.id}
                    className={cn(
                      'group flex items-center justify-between gap-1 rounded-[10px] px-2.5 py-1.5 text-[13px] transition-colors',
                      active
                        ? 'bg-sidebar-accent text-foreground font-medium'
                        : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground'
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => selectThread(thread.id)}
                      className="flex flex-1 items-center gap-2 min-w-0 text-left"
                    >
                      <MessageSquare className="h-3.5 w-3.5 shrink-0 opacity-60" />
                      <span className="truncate">{thread.title}</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteThread(thread.id)
                      }}
                      title="Delete chat"
                      aria-label="Delete chat"
                      className="opacity-0 group-hover:opacity-100 flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:text-destructive transition-opacity"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Quiet Apple Footer — Light / Dark mode only */}
      <div className="border-t border-sidebar-border px-3 py-3">
        <div className="flex items-center gap-2 px-1.5 pb-2.5">
          <span className="size-1.5 rounded-full bg-primary shrink-0" />
          <span className="truncate text-[11.5px] font-medium text-muted-foreground">
            Frame 1 Preview
          </span>
        </div>

        <div className="grid grid-cols-2 gap-1 rounded-[12px] bg-canvas/70 p-1 border border-border/75">
          <button
            type="button"
            onClick={() => setTheme('light')}
            className={cn(
              'flex items-center justify-center gap-1.5 rounded-[9px] py-1.5 text-xs font-medium transition-all duration-150 active:scale-[0.98]',
              theme === 'light'
                ? 'bg-elevated text-foreground shadow-2xs border border-border/80'
                : 'text-muted-foreground hover:text-foreground border border-transparent',
            )}
          >
            <Sun className="h-3.5 w-3.5" />
            <span>Light</span>
          </button>

          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={cn(
              'flex items-center justify-center gap-1.5 rounded-[9px] py-1.5 text-xs font-medium transition-all duration-150 active:scale-[0.98]',
              theme === 'dark'
                ? 'bg-elevated text-foreground shadow-2xs border border-border/80'
                : 'text-muted-foreground hover:text-foreground border border-transparent',
            )}
          >
            <Moon className="h-3.5 w-3.5" />
            <span>Dark</span>
          </button>
        </div>
      </div>

      {/* Create Project Dialog */}
      <Dialog open={newProjectOpen} onOpenChange={setNewProjectOpen}>
        <DialogContent className="sm:max-w-[420px] rounded-[24px] bg-surface border-border">
          <form onSubmit={handleCreateProject}>
            <DialogHeader>
              <DialogTitle className="font-display text-xl font-medium">
                New Project
              </DialogTitle>
              <DialogDescription>
                Group related architectural frames and set a default target model.
              </DialogDescription>
            </DialogHeader>

            <div className="mt-4 space-y-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">
                  Name
                </label>
                <Input
                  value={projName}
                  onChange={(e) => setProjName(e.target.value)}
                  placeholder="e.g., Meridian Studio"
                  autoFocus
                  className="rounded-xl bg-canvas"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">
                  Description
                </label>
                <Input
                  value={projDesc}
                  onChange={(e) => setProjDesc(e.target.value)}
                  placeholder="Optional product scope"
                  className="rounded-xl bg-canvas"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">
                  Target Model
                </label>
                <select
                  value={projModel}
                  onChange={(e) => setProjModel(e.target.value)}
                  className="h-9 w-full rounded-xl border border-input bg-canvas px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {TARGET_MODELS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.familyLabel})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <DialogFooter className="mt-5">
              <button
                type="button"
                onClick={() => setNewProjectOpen(false)}
                className="rounded-full px-4 py-1.5 text-xs text-muted-foreground hover:text-foreground"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!projName.trim()}
                className="rounded-full bg-primary px-5 py-1.5 text-xs font-medium text-primary-foreground disabled:opacity-40 hover:opacity-95 active:scale-[0.98]"
              >
                Create
              </button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </aside>
  )
}
