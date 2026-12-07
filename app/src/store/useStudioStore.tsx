import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { BlueprintArtifact } from '@/lib/frameParser'
import type { PromptMode } from '@/lib/frameMockAdapter'
import { normalizeTargetModelId } from '@/lib/adapters'

export interface StudioProject {
  id: string
  name: string
  description: string
  targetModel: string
  updatedAt: number
}

export interface StudioThread {
  id: string
  title: string
  projectId: string | null
  updatedAt: number
  createdAt: number
}

interface PersistedState {
  hasCompletedOnboarding: boolean
  theme: 'dark' | 'light'
  selectedTargetModel: string
  promptMode: PromptMode
  projects: StudioProject[]
  threads: StudioThread[]
  activeThreadId: string
  activeProjectId: string | null
}

const STORAGE_KEY = 'frame_studio_state_v2'

const DEFAULT_PROJECTS: StudioProject[] = []

function makeFreshThread(): StudioThread {
  const stamp = Date.now()
  return {
    id: `thread-${stamp}`,
    title: 'New Frame',
    projectId: null,
    createdAt: stamp,
    updatedAt: stamp,
  }
}

const DEFAULT_THREADS: StudioThread[] = [makeFreshThread()]

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>
      if (parsed && Array.isArray(parsed.threads) && parsed.threads.length > 0) {
        return {
          hasCompletedOnboarding: Boolean(parsed.hasCompletedOnboarding),
          theme: parsed.theme === 'light' ? 'light' : 'dark',
          selectedTargetModel: normalizeTargetModelId(
            parsed.selectedTargetModel || 'Claude Opus 5.5',
          ),
          promptMode: parsed.promptMode || 'auto',
          projects: Array.isArray(parsed.projects)
            ? parsed.projects.map((p) => ({
                ...p,
                targetModel: normalizeTargetModelId(p.targetModel),
              }))
            : DEFAULT_PROJECTS,
          threads: parsed.threads,
          activeThreadId: parsed.activeThreadId || parsed.threads[0].id,
          activeProjectId: parsed.activeProjectId ?? null,
        }
      }
    }
  } catch {
    // ignore corrupted localStorage
  }

  return {
    hasCompletedOnboarding: false,
    theme: 'dark',
    selectedTargetModel: 'Claude Opus 5.5',
    promptMode: 'auto',
    projects: DEFAULT_PROJECTS,
    threads: DEFAULT_THREADS,
    activeThreadId: DEFAULT_THREADS[0].id,
    activeProjectId: null,
  }
}

interface StudioContextValue extends PersistedState {
  activeBlueprint: BlueprintArtifact | null
  setActiveBlueprint: (bp: BlueprintArtifact | null) => void
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  mobileSidebarOpen: boolean
  setMobileSidebarOpen: (open: boolean) => void
  commandOpen: boolean
  setCommandOpen: (open: boolean) => void
  settingsOpen: boolean
  setSettingsOpen: (open: boolean) => void
  completeOnboarding: (chosenModel?: string) => void
  replayOnboarding: () => void
  toggleTheme: () => void
  setTheme: (theme: 'dark' | 'light') => void
  setSelectedTargetModel: (modelId: string) => void
  setPromptMode: (mode: PromptMode) => void
  createNewThread: (projectId?: string | null) => string
  selectThread: (threadId: string) => void
  deleteThread: (threadId: string) => void
  renameThread: (threadId: string, title: string) => void
  selectProject: (projectId: string | null) => void
  createProject: (name: string, description: string, targetModel: string) => StudioProject
  renameProject: (projectId: string, name: string) => void
  deleteProject: (projectId: string) => void
}

const StudioContext = createContext<StudioContextValue | null>(null)

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadInitialState)
  const [activeBlueprint, setActiveBlueprint] = useState<BlueprintArtifact | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // ignore quota errors
    }
  }, [state])

  // Sync dark/light class on <html>
  useEffect(() => {
    const root = document.documentElement
    if (state.theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [state.theme])

  const completeOnboarding = useCallback((chosenModel?: string) => {
    setState((prev) => ({
      ...prev,
      hasCompletedOnboarding: true,
      selectedTargetModel: chosenModel || prev.selectedTargetModel,
    }))
  }, [])

  const replayOnboarding = useCallback(() => {
    setSettingsOpen(false)
    setActiveBlueprint(null)
    setState((prev) => ({
      ...prev,
      hasCompletedOnboarding: false,
    }))
  }, [])

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }))
  }, [])

  const setTheme = useCallback((theme: 'dark' | 'light') => {
    setState((prev) => ({ ...prev, theme }))
  }, [])

  const setSelectedTargetModel = useCallback((selectedTargetModel: string) => {
    setState((prev) => ({ ...prev, selectedTargetModel }))
  }, [])

  const setPromptMode = useCallback((promptMode: PromptMode) => {
    setState((prev) => ({ ...prev, promptMode }))
  }, [])

  const createNewThread = useCallback((projectId?: string | null) => {
    const id = `thread-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    const stamp = Date.now()
    setActiveBlueprint(null)
    setState((prev) => {
      const targetProjectId = projectId !== undefined ? projectId : prev.activeProjectId
      const newThread: StudioThread = {
        id,
        title: 'New Frame',
        projectId: targetProjectId,
        createdAt: stamp,
        updatedAt: stamp,
      }
      return {
        ...prev,
        threads: [newThread, ...prev.threads],
        activeThreadId: id,
      }
    })
    return id
  }, [])

  const selectThread = useCallback((threadId: string) => {
    setActiveBlueprint(null)
    setMobileSidebarOpen(false)
    setState((prev) => ({
      ...prev,
      activeThreadId: threadId,
    }))
  }, [])

  const deleteThread = useCallback((threadId: string) => {
    setState((prev) => {
      const remaining = prev.threads.filter((t) => t.id !== threadId)
      if (remaining.length === 0) {
        const fresh: StudioThread = {
          id: `thread-${Date.now()}`,
          title: 'New Frame',
          projectId: prev.activeProjectId,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        }
        return {
          ...prev,
          threads: [fresh],
          activeThreadId: fresh.id,
        }
      }
      const nextActive = prev.activeThreadId === threadId ? remaining[0].id : prev.activeThreadId
      return {
        ...prev,
        threads: remaining,
        activeThreadId: nextActive,
      }
    })
  }, [])

  const renameThread = useCallback((threadId: string, title: string) => {
    const trimmed = title.trim()
    if (!trimmed) return
    setState((prev) => ({
      ...prev,
      threads: prev.threads.map((t) =>
        t.id === threadId ? { ...t, title: trimmed, updatedAt: Date.now() } : t
      ),
    }))
  }, [])

  const selectProject = useCallback((projectId: string | null) => {
    setState((prev) => {
      const project = prev.projects.find((p) => p.id === projectId)
      return {
        ...prev,
        activeProjectId: projectId,
        selectedTargetModel: project?.targetModel || prev.selectedTargetModel,
      }
    })
  }, [])

  const createProject = useCallback((name: string, description: string, targetModel: string) => {
    const project: StudioProject = {
      id: `proj-${Date.now()}`,
      name: name.trim() || 'Untitled Project',
      description: description.trim() || 'Product architecture & design system',
      targetModel,
      updatedAt: Date.now(),
    }
    setState((prev) => ({
      ...prev,
      projects: [project, ...prev.projects],
      activeProjectId: project.id,
      selectedTargetModel: targetModel,
    }))
    return project
  }, [])

  const renameProject = useCallback((projectId: string, name: string) => {
    const trimmed = name.trim()
    if (!trimmed) return
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projectId ? { ...p, name: trimmed, updatedAt: Date.now() } : p,
      ),
    }))
  }, [])

  const deleteProject = useCallback((projectId: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== projectId),
      activeProjectId: prev.activeProjectId === projectId ? null : prev.activeProjectId,
      threads: prev.threads.map((t) =>
        t.projectId === projectId ? { ...t, projectId: null } : t
      ),
    }))
  }, [])

  const value = useMemo<StudioContextValue>(
    () => ({
      ...state,
      activeBlueprint,
      setActiveBlueprint,
      sidebarOpen,
      setSidebarOpen,
      mobileSidebarOpen,
      setMobileSidebarOpen,
      commandOpen,
      setCommandOpen,
      settingsOpen,
      setSettingsOpen,
      completeOnboarding,
      replayOnboarding,
      toggleTheme,
      setTheme,
      setSelectedTargetModel,
      setPromptMode,
      createNewThread,
      selectThread,
      deleteThread,
      renameThread,
      selectProject,
      createProject,
      renameProject,
      deleteProject,
    }),
    [
      state,
      activeBlueprint,
      sidebarOpen,
      mobileSidebarOpen,
      commandOpen,
      settingsOpen,
      completeOnboarding,
      replayOnboarding,
      toggleTheme,
      setTheme,
      setSelectedTargetModel,
      setPromptMode,
      createNewThread,
      selectThread,
      deleteThread,
      renameThread,
      selectProject,
      createProject,
      renameProject,
      deleteProject,
    ]
  )

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>
}

export function useStudioStore() {
  const ctx = useContext(StudioContext)
  if (!ctx) throw new Error('useStudioStore must be used inside StudioProvider')
  return ctx
}
