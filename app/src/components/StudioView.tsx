import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  Command,
  Copy,
  Download,
  Folder,
  FolderInput,
  FolderPlus,
  LoaderCircle,
  PanelLeft,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  ShieldAlert,
  Square,
  Trash2,
  X,
} from "lucide-react";
import { ArtifactPane } from "@/components/ArtifactPane";
import { BrandIcon } from "@/components/BrandIcon";
import { CritiqueCard } from "@/components/CritiqueCard";
import { DiscoveryCards } from "@/components/DiscoveryCards";
import { FrameMark } from "@/components/FrameMark";
import { HandoffCard } from "@/components/HandoffCard";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { ModelBrandIcon, type BrandFamily } from "@/components/ModelBrandIcon";
import { ThemeToggleButton } from "@/components/ThemeToggleButton";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { copyToClipboard } from "@/lib/clipboard";
import { STUDIO_GREETINGS } from "@/lib/greetings";
import {
  getTargetModelOption,
  getTechStackOption,
  TARGET_MODELS,
  TECH_STACKS,
  type TargetModelName,
} from "@/lib/models";
import { cn } from "@/lib/utils";
import { useFrameStore, type StudioMessage } from "@/store/useFrameStore";

const BRAND_TABS: { id: BrandFamily; label: string }[] = [
  { id: "claude", label: "Claude" },
  { id: "gemini", label: "Gemini" },
  { id: "openai", label: "OpenAI" },
];

const STARTER_PROMPTS = [
  {
    eyebrow: "WORKSPACE",
    title: "Issue Triage Inbox",
    detail: "Keyboard-first split inspector, filters, and instant 0 ms actions.",
    prompt:
      "Design a keyboard-first engineering issue triage workspace with split-pane inspection, priority filters, and instant command palette actions.",
    critique: false,
  },
  {
    eyebrow: "CONSOLE",
    title: "Inference Telemetry",
    detail: "High-density surfaces, tabular latencies, and live model slots.",
    prompt:
      "Architect a high-density local inference & latency telemetry console with tabular metrics, model slot inspection, and live event filtering.",
    critique: false,
  },
  {
    eyebrow: "AUDIT",
    title: "Glass Contrast Audit",
    detail: "Catch blur stacking, weak APCA contrast, and sluggish motion.",
    prompt:
      "Critique a dashboard that uses heavy frosted glass on every nested card, neon borders, transition: all 400ms on table rows, and centered modal dropdowns.",
    critique: true,
  },
];

function formatTime(ts: number): string {
  try {
    return new Intl.DateTimeFormat(undefined, {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(ts));
  } catch {
    return "";
  }
}

function ThinkPill({
  think,
  durationMs,
  isStreaming,
}: {
  think: string;
  durationMs?: number;
  isStreaming?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const seconds = durationMs ? (durationMs / 1000).toFixed(1) : null;

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="liquid-glass-pill tactile-press inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
      >
        {isStreaming && !durationMs ? (
          <LoaderCircle className="size-3.5 animate-spin text-[var(--accent-primary)]" />
        ) : (
          <span className="size-1.5 rounded-full bg-[var(--accent-primary)]" />
        )}
        <span className="font-mono text-[11.5px] tabular-nums">
          Reasoning{seconds ? ` · ${seconds}s` : "…"}
        </span>
        <ChevronDown
          className={`size-3 text-[var(--text-muted)] transition-transform duration-150 ease-[var(--ease-out)] ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.pre
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="max-h-60 overflow-auto whitespace-pre-wrap break-words rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 font-mono text-[11.5px] leading-[1.6] text-[var(--text-muted)]"
          >
            {think}
          </motion.pre>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function AssistantMessageBlock({
  message,
  previousUserPrompt,
  targetBrand,
  targetModelLabel,
  sessionTitle,
  isArtifactOpen,
  onOpenArtifact,
  onSubmitDiscovery,
}: {
  message: StudioMessage;
  previousUserPrompt?: string;
  targetBrand: BrandFamily;
  targetModelLabel: string;
  sessionTitle: string;
  isArtifactOpen: boolean;
  onOpenArtifact: () => void;
  onSubmitDiscovery: (summary: string) => void;
}) {
  const parsed = message.parsed;
  const reduceMotion = useReducedMotion();
  const [copiedBody, setCopiedBody] = useState(false);

  const handleCopyBody = async () => {
    const text = parsed?.handoffPrompt || parsed?.bodyText || message.rawContent;
    const ok = await copyToClipboard(text);
    if (!ok) return;
    setCopiedBody(true);
    window.setTimeout(() => setCopiedBody(false), 1600);
  };

  return (
    <motion.article
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
      className="flex min-w-0 flex-col gap-3"
    >
      <div className="flex items-center gap-2">
        <FrameMark size="sm" className="size-6 rounded-md" />
        <span className="text-xs font-medium text-[var(--text-primary)]">Frame</span>
        <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
          {formatTime(message.createdAt)}
        </span>
      </div>

      {message.error ? (
        <div className="rounded-2xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-xs text-red-600 dark:text-red-200">
          {message.error}
        </div>
      ) : (
        <div className="flex min-w-0 flex-col gap-3.5 pl-8">
          {parsed?.think ? (
            <ThinkPill
              think={parsed.think}
              durationMs={message.thinkDurationMs}
              isStreaming={message.isStreaming}
            />
          ) : message.isStreaming ? (
            <div className="liquid-glass-pill inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs text-[var(--text-secondary)]">
              <LoaderCircle className="size-3.5 animate-spin text-[var(--accent-primary)]" />
              <span className="font-mono text-[11.5px]">Analyzing…</span>
            </div>
          ) : null}

          {message.isRefining ? (
            <div className="liquid-glass-pill inline-flex w-fit items-center gap-2 rounded-full border-[var(--accent-primary)]/45 px-3 py-1.5 text-xs text-[var(--accent-primary)]">
              <LoaderCircle className="size-3.5 animate-spin" />
              <span className="font-mono text-[11.5px]">Refining contract…</span>
            </div>
          ) : null}

          {parsed?.discoveryCards && parsed.discoveryCards.length > 0 ? (
            <div className="flex flex-col gap-3.5">
              {parsed.preamble ? (
                <MarkdownRenderer content={parsed.preamble} />
              ) : null}
              <DiscoveryCards
                cards={parsed.discoveryCards}
                disabled={message.isStreaming || message.isRefining}
                onSubmitDecisions={onSubmitDiscovery}
              />
            </div>
          ) : parsed && (parsed.handoffPrompt !== null || parsed.handoffStreaming) ? (
            <HandoffCard
              preamble={parsed.preamble}
              handoffPrompt={parsed.handoffPrompt ?? ""}
              breakdown={message.breakdown}
              targetBrand={targetBrand}
              targetModelLabel={targetModelLabel}
              sessionTitle={sessionTitle}
              userPrompt={previousUserPrompt}
              isStreaming={parsed.handoffStreaming}
              isOpenInPane={isArtifactOpen}
              onOpenArtifact={onOpenArtifact}
            />
          ) : parsed?.mode === "DESIGN_CRITIQUE" && parsed.bodyText ? (
            <CritiqueCard bodyText={parsed.bodyText} />
          ) : parsed?.bodyText ? (
            <div className="flex flex-col gap-2">
              <div data-liquid="" className="surface-card select-text rounded-2xl px-5 py-4">
                <MarkdownRenderer content={parsed.bodyText} />
              </div>
              {!message.isStreaming ? (
                <div className="flex items-center gap-1 pl-1">
                  <button
                    type="button"
                    onClick={() => void handleCopyBody()}
                    aria-label="Copy response"
                    className="tactile-press inline-flex h-7 items-center gap-1.5 rounded-lg px-2 text-xs text-[var(--text-muted)] hover:bg-[var(--bg-well-hover)] hover:text-[var(--text-primary)]"
                  >
                    {copiedBody ? (
                      <Check className="size-3.5 text-[var(--accent-emerald)]" />
                    ) : (
                      <Copy className="size-3.5" />
                    )}
                    <span>{copiedBody ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      )}
    </motion.article>
  );
}

export function StudioView() {
  const {
    theme,
    sidebarOpen,
    greetingIndex,
    hardware,
    selectedQuant,
    selectedModelId,
    modelStatus,
    isCheckingModelUpdate,
    appUpdate,
    targetModel,
    stack,
    deepBlueprint,
    critiqueMode,
    projects,
    activeProjectId,
    sessions,
    activeSessionId,
    activeArtifactMessageId,
    isGenerating,
    isRefining,
    toggleTheme,
    toggleSidebar,
    setSelectedModelId,
    setTargetModel,
    setStack,
    setDeepBlueprint,
    setCritiqueMode,
    setView,
    openVariantPicker,
    toggleCommandPalette,
    openArtifact,
    closeArtifact,
    createProject,
    renameProject,
    selectProject,
    deleteProject,
    assignSessionToProject,
    checkModelUpdates,
    installSelectedModel,
    installAppUpdate,
    sendPrompt,
    stopGeneration,
    newSession,
    selectSession,
    renameSession,
    deleteSession,
  } = useFrameStore();

  const currentModel = getTargetModelOption(targetModel);
  const currentStack = getTechStackOption(stack);
  const greeting = STUDIO_GREETINGS[greetingIndex] ?? STUDIO_GREETINGS[0];

  const visibleModels = modelStatus?.visibleModels ?? [];
  const activeLocalModel =
    visibleModels.find((m) => m.id === selectedModelId) ??
    modelStatus?.activeModel ?? {
      id: "frame-1-preview",
      displayName: "Frame 1 Preview",
      version: "1.0.0-preview.1",
      isPreview: true,
      ollamaTag: "frame-1-preview-4b",
      quants: {},
    };

  const [draft, setDraft] = useState("");
  const [sessionQuery, setSessionQuery] = useState("");
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState("");
  const [isAtBottom, setIsAtBottom] = useState(true);
  const [brandTab, setBrandTab] = useState<BrandFamily>(currentModel.brand);
  const [addingProject, setAddingProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectNameDraft, setProjectNameDraft] = useState("");
  const [modelPopoverOpen, setModelPopoverOpen] = useState(false);
  const [dragOverProjectId, setDragOverProjectId] = useState<string | "__all__" | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const modelPopoverRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [draft]);

  useEffect(() => {
    setBrandTab(currentModel.brand);
  }, [currentModel.brand]);

  // Close bottom-left Model Popover on outside click or Escape
  useEffect(() => {
    if (!modelPopoverOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        modelPopoverRef.current &&
        !modelPopoverRef.current.contains(e.target as Node)
      ) {
        setModelPopoverOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModelPopoverOpen(false);
    };
    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modelPopoverOpen]);

  const activeSession = activeSessionId
    ? sessions.find((s) => s.id === activeSessionId)
    : undefined;
  const messages = activeSession?.messages ?? [];

  const activeArtifactMessage = useMemo(() => {
    if (!activeArtifactMessageId) return null;
    const found = messages.find((m) => m.id === activeArtifactMessageId);
    if (!found || found.role !== "assistant") return null;
    if (
      found.parsed?.handoffPrompt === null ||
      found.parsed?.handoffPrompt === undefined
    ) {
      return null;
    }
    return found;
  }, [activeArtifactMessageId, messages]);

  const projectNameMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of projects) map.set(p.id, p.name);
    return map;
  }, [projects]);

  const visibleSessions = useMemo(() => {
    const byProject = activeProjectId
      ? sessions.filter((s) => s.projectId === activeProjectId)
      : sessions;
    const q = sessionQuery.trim().toLowerCase();
    if (!q) return byProject;
    return byProject.filter((s) => s.title.toLowerCase().includes(q));
  }, [activeProjectId, sessionQuery, sessions]);

  const brandFilteredModels = useMemo(
    () => TARGET_MODELS.filter((m) => m.brand === brandTab),
    [brandTab]
  );

  useEffect(() => {
    if (isAtBottom) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages.length, isRefining, isAtBottom]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setIsAtBottom(distanceFromBottom < 96);
  };

  const jumpToLatest = () => {
    setIsAtBottom(true);
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSend = () => {
    if (!draft.trim() || isGenerating) return;
    const text = draft;
    setDraft("");
    setIsAtBottom(true);
    void sendPrompt(text);
  };

  const handleStarterClick = (starter: (typeof STARTER_PROMPTS)[number]) => {
    setCritiqueMode(starter.critique);
    setIsAtBottom(true);
    void sendPrompt(starter.prompt);
  };

  const handleCreateProject = () => {
    if (!newProjectName.trim()) {
      setAddingProject(false);
      return;
    }
    createProject(newProjectName);
    setNewProjectName("");
    setAddingProject(false);
  };

  const startProjectRename = (id: string, currentName: string) => {
    setEditingProjectId(id);
    setProjectNameDraft(currentName);
  };

  const commitProjectRename = () => {
    if (editingProjectId && projectNameDraft.trim()) {
      renameProject(editingProjectId, projectNameDraft);
    }
    setEditingProjectId(null);
    setProjectNameDraft("");
  };

  const startTitleRename = () => {
    if (!activeSession) return;
    setTitleDraft(activeSession.title);
    setEditingTitle(true);
  };

  const commitTitleRename = () => {
    if (activeSession && titleDraft.trim()) {
      renameSession(activeSession.id, titleDraft);
    }
    setEditingTitle(false);
  };

  const handleToggleModelPopover = () => {
    const next = !modelPopoverOpen;
    setModelPopoverOpen(next);
    if (next) {
      void checkModelUpdates();
    }
  };

  return (
    <div className="studio-ambient-canvas flex h-screen w-full overflow-hidden text-[var(--text-primary)]">
      {/* Left Collapsible Liquid Glass Rail */}
      <AnimatePresence initial={false}>
        {sidebarOpen ? (
          <motion.aside
            key="sidebar"
            initial={reduceMotion ? { opacity: 0 } : { x: -24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { x: -24, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
            aria-label="Workspace Sidebar"
            className="liquid-glass-sidebar flex h-full w-[256px] shrink-0 flex-col border-r border-[var(--border-subtle)] px-3 py-3"
          >
            {/* Brand Row */}
            <div className="flex items-center justify-between gap-2 px-1.5 pb-3">
              <div className="flex items-center gap-2.5">
                <FrameMark size="sm" />
                <span className="font-editorial text-[22px] leading-none text-[var(--text-primary)]">
                  Frame
                </span>
              </div>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={toggleSidebar}
                      aria-label="Collapse sidebar"
                      className="size-8 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-well-hover)] hover:text-[var(--text-primary)]"
                    >
                      <PanelLeft />
                    </Button>
                  }
                />
                <TooltipContent>Toggle Sidebar (⌘B)</TooltipContent>
              </Tooltip>
            </div>

            {/* New Spec Button */}
            <Button
              data-liquid=""
              variant="ghost"
              onClick={() => newSession()}
              className="liquid-glass-pill tactile-press mb-4 h-10 w-full justify-between rounded-xl px-3 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
            >
              <span className="flex items-center gap-2">
                <Plus className="size-3.5 text-[var(--accent-primary)]" />
                New Spec
              </span>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">⌘N</span>
            </Button>

            {/* Projects Section (Zero sample projects; create, rename, delete) */}
            <div className="mb-4 flex flex-col gap-1">
              <div className="flex items-center justify-between px-2 pb-1">
                <span className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  Projects
                </span>
                <button
                  type="button"
                  onClick={() => setAddingProject((v) => !v)}
                  aria-label="Create project"
                  className="flex size-5 items-center justify-center rounded-md text-[var(--text-muted)] transition-colors duration-150 hover:bg-[var(--bg-well-hover)] hover:text-[var(--text-primary)]"
                >
                  <FolderPlus className="size-3.5" />
                </button>
              </div>

              <AnimatePresence>
                {addingProject ? (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                    className="flex items-center gap-1.5 px-1 pb-1"
                  >
                    <Input
                      autoFocus
                      value={newProjectName}
                      onChange={(e) => setNewProjectName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleCreateProject();
                        if (e.key === "Escape") {
                          setAddingProject(false);
                          setNewProjectName("");
                        }
                      }}
                      placeholder="Project name…"
                      className="h-8 rounded-lg border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs"
                    />
                    <Button
                      size="icon-sm"
                      onClick={handleCreateProject}
                      aria-label="Save project"
                      className="size-8 shrink-0 rounded-lg bg-[var(--accent-primary)] text-[var(--primary-foreground)]"
                    >
                      <Check className="size-3.5" />
                    </Button>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <button
                type="button"
                onClick={() => selectProject(null)}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.dataTransfer.dropEffect = "move";
                  setDragOverProjectId("__all__");
                }}
                onDragLeave={() =>
                  setDragOverProjectId((cur) => (cur === "__all__" ? null : cur))
                }
                onDrop={(e) => {
                  e.preventDefault();
                  const sid = e.dataTransfer.getData("text/plain");
                  if (sid) assignSessionToProject(sid, null);
                  setDragOverProjectId(null);
                }}
                className={cn(
                  "flex min-h-8 items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs transition-colors duration-150",
                  dragOverProjectId === "__all__"
                    ? "bg-[var(--accent-primary-soft)] ring-1 ring-[var(--accent-primary)] text-[var(--text-primary)]"
                    : activeProjectId === null
                      ? "bg-[var(--bg-well-hover)] font-medium text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-well)]"
                )}
              >
                <span className="truncate">All Specifications</span>
                <span className="font-mono text-[10px] tabular-nums text-[var(--text-muted)]">
                  {sessions.length}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {projects.map((proj) => {
                  const isSelected = activeProjectId === proj.id;
                  const isEditing = editingProjectId === proj.id;
                  const isDragTarget = dragOverProjectId === proj.id;
                  const count = sessions.filter((s) => s.projectId === proj.id).length;

                  return (
                    <motion.div
                      key={proj.id}
                      layout
                      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        e.dataTransfer.dropEffect = "move";
                        setDragOverProjectId(proj.id);
                      }}
                      onDragLeave={() =>
                        setDragOverProjectId((cur) => (cur === proj.id ? null : cur))
                      }
                      onDrop={(e) => {
                        e.preventDefault();
                        const sid = e.dataTransfer.getData("text/plain");
                        if (sid) assignSessionToProject(sid, proj.id);
                        setDragOverProjectId(null);
                      }}
                      className={cn(
                        "group flex min-h-8 items-center gap-1 rounded-xl px-2 py-1 transition-colors duration-150",
                        isDragTarget
                          ? "bg-[var(--accent-primary-soft)] ring-1 ring-[var(--accent-primary)] font-medium text-[var(--text-primary)]"
                          : isSelected
                            ? "bg-[var(--accent-primary-soft)] font-medium text-[var(--text-primary)]"
                            : "text-[var(--text-secondary)] hover:bg-[var(--bg-well)]"
                      )}
                    >
                      {isEditing ? (
                        <Input
                          autoFocus
                          value={projectNameDraft}
                          onChange={(e) => setProjectNameDraft(e.target.value)}
                          onBlur={commitProjectRename}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") commitProjectRename();
                            if (e.key === "Escape") setEditingProjectId(null);
                          }}
                          aria-label="Rename project"
                          className="h-7 flex-1 rounded-md border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-xs"
                        />
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => selectProject(proj.id)}
                            onDoubleClick={() => startProjectRename(proj.id, proj.name)}
                            className="flex min-w-0 flex-1 items-center gap-2 text-left text-xs"
                          >
                            <Folder
                              className={cn(
                                "size-3.5 shrink-0",
                                isSelected
                                  ? "text-[var(--accent-primary)]"
                                  : "text-[var(--text-muted)]"
                              )}
                            />
                            <span className="truncate">{proj.name}</span>
                          </button>

                          <div className="flex shrink-0 items-center gap-0.5">
                            <button
                              type="button"
                              onClick={() => startProjectRename(proj.id, proj.name)}
                              aria-label={`Rename ${proj.name}`}
                              className="flex size-5 items-center justify-center rounded text-[var(--text-muted)] opacity-0 transition-opacity duration-150 hover:bg-[var(--bg-well-hover)] hover:text-[var(--text-primary)] group-hover:opacity-100 focus-visible:opacity-100"
                            >
                              <Pencil className="size-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteProject(proj.id)}
                              aria-label={`Delete ${proj.name}`}
                              className="flex size-5 items-center justify-center rounded text-[var(--text-muted)] opacity-0 transition-opacity duration-150 hover:bg-[var(--bg-well-hover)] hover:text-red-500 group-hover:opacity-100 focus-visible:opacity-100"
                            >
                              <Trash2 className="size-3" />
                            </button>
                            <span className="pl-0.5 font-mono text-[10px] tabular-nums text-[var(--text-muted)]">
                              {count}
                            </span>
                          </div>
                        </>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Search Sessions */}
            {sessions.length > 1 ? (
              <div className="relative mb-2.5">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
                <Input
                  value={sessionQuery}
                  onChange={(e) => setSessionQuery(e.target.value)}
                  placeholder="Filter…"
                  aria-label="Filter specifications"
                  className="h-8 rounded-xl border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 pl-8 pr-7 text-xs"
                />
                {sessionQuery ? (
                  <button
                    type="button"
                    onClick={() => setSessionQuery("")}
                    aria-label="Clear filter"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    <X className="size-3" />
                  </button>
                ) : null}
              </div>
            ) : null}

            <div className="flex items-center justify-between px-2 pb-1.5">
              <span className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                Recent
              </span>
              <span className="font-mono text-[10px] tabular-nums text-[var(--text-muted)]">
                {visibleSessions.length}
              </span>
            </div>

            {/* Sessions List */}
            <div className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto pr-0.5">
              {visibleSessions.length === 0 ? (
                <div className="flex flex-col items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] px-3 py-5 text-center">
                  <p className="text-xs text-[var(--text-muted)]">
                    No specifications yet
                  </p>
                  {sessionQuery ? (
                    <button
                      type="button"
                      onClick={() => setSessionQuery("")}
                      className="text-xs font-medium text-[var(--accent-primary)] hover:underline"
                    >
                      Reset filter
                    </button>
                  ) : null}
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {visibleSessions.map((sess) => {
                    const isSelected = sess.id === activeSessionId;
                    const sessModel = getTargetModelOption(sess.targetModel);
                    const assignedProjectName = sess.projectId
                      ? projectNameMap.get(sess.projectId)
                      : null;
                    return (
                      <motion.div
                        key={sess.id}
                        layout
                        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                        draggable
                        onDragStartCapture={(e) => {
                          e.dataTransfer.setData("text/plain", sess.id);
                          e.dataTransfer.effectAllowed = "move";
                        }}
                        className={cn(
                          "group flex min-h-9 items-center gap-1.5 rounded-xl px-2.5 py-1.5 transition-colors duration-150",
                          isSelected
                            ? "border border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 shadow-xs"
                            : "border border-transparent hover:bg-[var(--bg-well)]"
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => selectSession(sess.id)}
                          className="flex min-w-0 flex-1 items-center gap-2 text-left"
                        >
                          <ModelBrandIcon family={sessModel.brand} className="size-3.5 shrink-0" />
                          <div className="flex min-w-0 flex-1 flex-col">
                            <span
                              className={cn(
                                "truncate text-xs",
                                isSelected
                                  ? "font-medium text-[var(--text-primary)]"
                                  : "text-[var(--text-secondary)]"
                              )}
                            >
                              {sess.title}
                            </span>
                            {activeProjectId === null && assignedProjectName ? (
                              <span className="truncate font-mono text-[9.5px] text-[var(--text-muted)]">
                                {assignedProjectName}
                              </span>
                            ) : null}
                          </div>
                        </button>

                        {/* Move chat to Project menu */}
                        {projects.length > 0 || sess.projectId ? (
                          <DropdownMenu>
                            <DropdownMenuTrigger
                              render={
                                <button
                                  type="button"
                                  aria-label={`Move ${sess.title} to project`}
                                  title="Move to project"
                                  className="flex size-6 shrink-0 items-center justify-center rounded-md text-[var(--text-muted)] opacity-0 transition-opacity duration-150 hover:bg-[var(--bg-well-hover)] hover:text-[var(--text-primary)] group-hover:opacity-100 focus-visible:opacity-100"
                                />
                              }
                            >
                              <FolderInput className="size-3" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                              align="end"
                              className="popover-surface w-44 rounded-xl p-1.5"
                            >
                              <DropdownMenuGroup className="flex flex-col gap-0.5">
                                <DropdownMenuItem
                                  onClick={() => assignSessionToProject(sess.id, null)}
                                  className={cn(
                                    "flex h-8 items-center justify-between rounded-lg px-2.5 text-xs",
                                    sess.projectId === null
                                      ? "bg-[var(--accent-primary-soft)] font-medium text-[var(--text-primary)]"
                                      : "text-[var(--text-secondary)]"
                                  )}
                                >
                                  <span className="truncate">No Project</span>
                                  {sess.projectId === null ? (
                                    <Check className="size-3 text-[var(--accent-primary)]" />
                                  ) : null}
                                </DropdownMenuItem>
                                {projects.map((p) => {
                                  const assigned = sess.projectId === p.id;
                                  return (
                                    <DropdownMenuItem
                                      key={p.id}
                                      onClick={() => assignSessionToProject(sess.id, p.id)}
                                      className={cn(
                                        "flex h-8 items-center justify-between rounded-lg px-2.5 text-xs",
                                        assigned
                                          ? "bg-[var(--accent-primary-soft)] font-medium text-[var(--text-primary)]"
                                          : "text-[var(--text-secondary)]"
                                      )}
                                    >
                                      <span className="flex min-w-0 items-center gap-1.5">
                                        <Folder className="size-3 shrink-0 text-[var(--text-muted)]" />
                                        <span className="truncate">{p.name}</span>
                                      </span>
                                      {assigned ? (
                                        <Check className="size-3 shrink-0 text-[var(--accent-primary)]" />
                                      ) : null}
                                    </DropdownMenuItem>
                                  );
                                })}
                              </DropdownMenuGroup>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        ) : null}

                        <button
                          type="button"
                          onClick={() => deleteSession(sess.id)}
                          aria-label={`Delete ${sess.title}`}
                          className="flex size-6 shrink-0 items-center justify-center rounded-md text-[var(--text-muted)] opacity-0 transition-opacity duration-150 hover:bg-[var(--bg-well-hover)] hover:text-red-500 group-hover:opacity-100 focus-visible:opacity-100"
                        >
                          <Trash2 className="size-3" />
                        </button>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              )}
            </div>

            {/* Footer: Local Model Pill ("Frame 1 Preview" — NO Ollama logo!) + Update Popover + Theme Toggle */}
            <div ref={modelPopoverRef} className="relative mt-3 flex items-center gap-1.5">
              {/* Floating Liquid Glass Model & Update Popover */}
              <AnimatePresence>
                {modelPopoverOpen ? (
                  <motion.div
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.97 }}
                    transition={
                      reduceMotion
                        ? { duration: 0.14 }
                        : { type: "spring", bounce: 0, duration: 0.26 }
                    }
                    style={{ transformOrigin: "bottom left" }}
                    className="popover-surface absolute bottom-[52px] left-0 z-40 flex w-[264px] flex-col gap-3 rounded-2xl p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--text-muted)]">
                        Local Engine
                      </span>
                      <button
                        type="button"
                        onClick={() => void checkModelUpdates()}
                        disabled={isCheckingModelUpdate}
                        aria-label="Check for model updates"
                        className="flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] text-[var(--text-secondary)] hover:bg-[var(--bg-well-hover)] hover:text-[var(--text-primary)]"
                      >
                        <RefreshCw
                          className={cn(
                            "size-3",
                            isCheckingModelUpdate && "animate-spin"
                          )}
                        />
                        <span>{isCheckingModelUpdate ? "Checking…" : "Check"}</span>
                      </button>
                    </div>

                    {/* Models following exact Preview / Stable priority rule */}
                    <div className="flex flex-col gap-1">
                      {(visibleModels.length > 0 ? visibleModels : [activeLocalModel]).map(
                        (model) => {
                          const isCurrent = model.id === activeLocalModel.id;
                          const isInstalledTag = modelStatus?.installedOllamaTags?.some((t) =>
                            t.startsWith(model.ollamaTag)
                          );
                          return (
                            <button
                              key={model.id}
                              type="button"
                              onClick={() => {
                                setSelectedModelId(model.id);
                                if (!isInstalledTag) {
                                  setModelPopoverOpen(false);
                                  setView("onboarding");
                                  void installSelectedModel(model.id, selectedQuant);
                                }
                              }}
                              className={cn(
                                "flex items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-left transition-colors duration-150",
                                isCurrent
                                  ? "border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)]"
                                  : "border-transparent hover:bg-[var(--bg-well)]"
                              )}
                            >
                              <div className="flex min-w-0 flex-col">
                                <span className="truncate text-xs font-medium text-[var(--text-primary)]">
                                  {model.displayName}
                                </span>
                                <span className="font-mono text-[10px] tabular-nums text-[var(--text-muted)]">
                                  v{model.version} · {selectedQuant}
                                </span>
                              </div>
                              {isCurrent && !modelStatus?.updateAvailable ? (
                                <Check className="size-3.5 shrink-0 text-[var(--accent-emerald)]" />
                              ) : !isInstalledTag ? (
                                <Download className="size-3.5 shrink-0 text-[var(--accent-primary)]" />
                              ) : null}
                            </button>
                          );
                        }
                      )}
                    </div>

                    {/* Status & 1-Click Update CTA */}
                    <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5 text-[11px]">
                      {modelStatus?.updateAvailable ? (
                        <Button
                          size="sm"
                          onClick={() => {
                            setModelPopoverOpen(false);
                            setView("onboarding");
                            void installSelectedModel(activeLocalModel.id, selectedQuant);
                          }}
                          className="h-8 w-full rounded-xl bg-[var(--accent-primary)] text-xs font-medium text-[var(--primary-foreground)] hover:bg-[var(--accent-primary-hover)]"
                        >
                          <Download data-icon="inline-start" />
                          Update to v{modelStatus.latestVersion}
                        </Button>
                      ) : (
                        <>
                          <span className="flex items-center gap-1.5 text-[var(--accent-emerald)]">
                            <Check className="size-3.5" />
                            Up to date
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setModelPopoverOpen(false);
                              openVariantPicker();
                            }}
                            className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                          >
                            Change variant
                          </button>
                        </>
                      )}
                    </div>

                    {/* App Auto-Update Row (when available) */}
                    {appUpdate.available ? (
                      <div className="border-t border-[var(--border-subtle)] pt-2.5">
                        <Button
                          size="sm"
                          disabled={appUpdate.installing}
                          onClick={() => void installAppUpdate()}
                          className="h-8 w-full rounded-xl bg-[var(--accent-apple)] text-xs font-medium text-white hover:opacity-92"
                        >
                          {appUpdate.installing
                            ? `Updating Frame (${appUpdate.progress}%)…`
                            : `Update Frame v${appUpdate.version}`}
                        </Button>
                      </div>
                    ) : null}
                  </motion.div>
                ) : null}
              </AnimatePresence>

              {/* Bottom-Left Model Button (NO Ollama Logo — Clean Frame 1 Preview!) */}
              <button
                data-liquid=""
                type="button"
                onClick={handleToggleModelPopover}
                className="tactile-press flex min-w-0 flex-1 items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] px-2.5 py-2 text-left hover:bg-[var(--bg-well-hover)]"
              >
                <span
                  className={cn(
                    "size-2 shrink-0 rounded-full",
                    modelStatus?.updateAvailable || appUpdate.available
                      ? "bg-[var(--accent-primary)]"
                      : hardware?.ollamaRunning
                        ? "bg-[var(--accent-emerald)]"
                        : "bg-[var(--text-muted)]"
                  )}
                />
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-xs font-medium text-[var(--text-primary)]">
                    {activeLocalModel.displayName}
                  </span>
                  <span className="font-mono text-[10px] tabular-nums text-[var(--text-muted)]">
                    {modelStatus?.updateAvailable
                      ? "Update available"
                      : `${selectedQuant} · Local`}
                  </span>
                </div>
                <ChevronDown
                  className={cn(
                    "size-3.5 shrink-0 text-[var(--text-muted)] transition-transform duration-150 ease-[var(--ease-out)]",
                    modelPopoverOpen && "rotate-180"
                  )}
                />
              </button>

              <Tooltip>
                <TooltipTrigger
                  render={
                    <ThemeToggleButton
                      theme={theme}
                      onToggle={toggleTheme}
                      className="size-11 shrink-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] hover:bg-[var(--bg-well-hover)]"
                    />
                  }
                />
                <TooltipContent>
                  {theme === "light" ? "Dark Mode" : "Light Mode"}
                </TooltipContent>
              </Tooltip>
            </div>
          </motion.aside>
        ) : null}
      </AnimatePresence>

      {/* Main Studio Stage + Right Split-Pane Artifact Document */}
      <div className="flex min-w-0 flex-1 overflow-hidden">
        <div className="relative flex min-w-0 flex-1 flex-col">
        {/* Floating Liquid Glass Top Chrome */}
        <header className="pointer-events-none absolute inset-x-0 top-0 z-20 px-4 pt-3.5">
          <div
            data-liquid=""
            className="liquid-glass-chrome pointer-events-auto mx-auto flex h-[54px] w-full max-w-[1040px] items-center justify-between gap-2.5 rounded-2xl px-2.5"
          >
            <div className="flex min-w-0 items-center gap-2">
              {!sidebarOpen ? (
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={toggleSidebar}
                  aria-label="Open sidebar"
                  className="size-9 rounded-xl text-[var(--text-secondary)] hover:bg-[var(--bg-well-hover)] hover:text-[var(--text-primary)]"
                >
                  <PanelLeft />
                </Button>
              ) : null}

              {editingTitle && activeSession ? (
                <Input
                  autoFocus
                  value={titleDraft}
                  onChange={(e) => setTitleDraft(e.target.value)}
                  onBlur={commitTitleRename}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") commitTitleRename();
                    if (e.key === "Escape") setEditingTitle(false);
                  }}
                  aria-label="Rename specification"
                  className="h-8 w-48 rounded-lg border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-xs"
                />
              ) : activeSession ? (
                <button
                  type="button"
                  onClick={startTitleRename}
                  title="Click to rename"
                  className="flex min-w-0 items-center gap-2 rounded-lg px-2 py-1 text-left transition-colors duration-150 hover:bg-[var(--bg-well)]"
                >
                  <span className="truncate text-xs font-medium text-[var(--text-primary)]">
                    {activeSession.title}
                  </span>
                </button>
              ) : (
                <span className="truncate px-2 text-xs font-medium text-[var(--text-muted)]">
                  {activeProjectId
                    ? (projectNameMap.get(activeProjectId) ?? "New Spec")
                    : "New Spec"}
                </span>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {/* Brand-Tabbed Model Selector with Sliding layoutId Spring */}
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-9 gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                    />
                  }
                >
                  <ModelBrandIcon family={currentModel.brand} className="size-3.5" />
                  <span>{currentModel.displayName}</span>
                  <ChevronDown data-icon="inline-end" className="text-[var(--text-muted)]" />
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  className="popover-surface w-[228px] rounded-2xl p-2"
                >
                  <div
                    role="tablist"
                    aria-label="Model family"
                    className="mb-2 grid grid-cols-3 gap-1 rounded-xl bg-[var(--seg-track-bg)] p-1"
                  >
                    {BRAND_TABS.map((tab) => {
                      const active = brandTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={tab.label}
                          title={tab.label}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setBrandTab(tab.id);
                          }}
                          className="relative flex h-9 items-center justify-center rounded-lg"
                        >
                          {active ? (
                            <motion.span
                              layoutId="brand-tab-pill"
                              transition={{ type: "spring", stiffness: 380, damping: 26, mass: 0.85 }}
                              className="absolute inset-0 rounded-lg border border-[var(--seg-active-border)] bg-[var(--seg-active-bg)] shadow-[var(--seg-active-shadow)]"
                            />
                          ) : null}
                          <ModelBrandIcon
                            family={tab.id}
                            className={cn(
                              "relative z-10 size-4 transition-opacity duration-150",
                              active ? "opacity-100" : "opacity-60 hover:opacity-95"
                            )}
                          />
                        </button>
                      );
                    })}
                  </div>

                  <DropdownMenuGroup className="flex flex-col gap-0.5">
                    {brandFilteredModels.map((m) => {
                      const isSelected = targetModel === m.name;
                      return (
                        <DropdownMenuItem
                          key={m.name}
                          onClick={() => setTargetModel(m.name as TargetModelName)}
                          className={cn(
                            "flex h-9 items-center justify-between rounded-xl px-3 text-xs",
                            isSelected
                              ? "bg-[var(--accent-primary-soft)] font-medium text-[var(--text-primary)]"
                              : "text-[var(--text-secondary)]"
                          )}
                        >
                          <span>{m.displayName}</span>
                          {isSelected ? (
                            <Check className="size-3.5 text-[var(--accent-primary)]" />
                          ) : null}
                        </DropdownMenuItem>
                      );
                    })}
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Output Stack Segmented Control with Sliding layoutId Apple Spring */}
              <div
                role="radiogroup"
                aria-label="Output Stack"
                className={cn(
                  "hidden items-center gap-0.5 rounded-xl bg-[var(--seg-track-bg)] p-1",
                  activeArtifactMessage ? "2xl:flex" : "lg:flex"
                )}
              >
                {TECH_STACKS.map((s) => {
                  const isActive = stack === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => setStack(s.id)}
                      className={cn(
                        "relative flex h-7.5 items-center gap-1.5 rounded-[9px] px-3 text-xs transition-colors duration-150",
                        isActive
                          ? "font-medium text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="stack-active-pill"
                          transition={{ type: "spring", stiffness: 360, damping: 25, mass: 0.85 }}
                          className="absolute inset-0 rounded-[9px] border border-[var(--seg-active-border)] bg-[var(--seg-active-bg)] shadow-[var(--seg-active-shadow)]"
                        />
                      ) : null}
                      <BrandIcon brand={s.brand} className="relative z-10 size-3.5" />
                      <span className="relative z-10">{s.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              {/* Deep Blueprint (A-Z) Switch */}
              <Tooltip>
                <TooltipTrigger
                  render={
                    <label className="flex h-9 cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-2.5 text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]">
                      <Switch
                        checked={deepBlueprint}
                        onCheckedChange={setDeepBlueprint}
                      />
                      <span className="hidden md:inline xl:hidden">A–Z</span>
                      <span className="hidden xl:inline">Full Spec</span>
                    </label>
                  }
                />
                <TooltipContent>
                  Full A–Z Spec (file tree, Zustand schema, shortcut table &amp; list arrow keys)
                </TooltipContent>
              </Tooltip>

              {/* Design Audit Toggle */}
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => setCritiqueMode(!critiqueMode)}
                      aria-label="Toggle Design Audit Mode"
                      className={cn(
                        "size-9 rounded-xl border",
                        critiqueMode
                          ? "border-[var(--accent-primary)]/50 bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]"
                      )}
                    >
                      <ShieldAlert />
                    </Button>
                  }
                />
                <TooltipContent>
                  {critiqueMode ? "Design Audit Active" : "Design Audit Mode"}
                </TooltipContent>
              </Tooltip>

              {/* Instant 0ms Command Palette Trigger */}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleCommandPalette}
                aria-label="Open Command Palette"
                className="h-9 gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-2.5 font-mono text-[11px] text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
              >
                <Command data-icon="inline-start" className="size-3" />
                <span>K</span>
              </Button>
            </div>
          </div>
        </header>

        {/* Scrollable Workspace Stream */}
        <main
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="studio-scroll-mask min-h-0 flex-1 overflow-y-auto px-6 pt-24 pb-44"
        >
          <div
            className={cn(
              "mx-auto flex w-full max-w-[740px] flex-col gap-7",
              messages.length === 0 && "min-h-full justify-center"
            )}
          >
            {messages.length === 0 ? (
              <div className="flex flex-col items-center gap-9 text-center">
                {/* Dynamic Rotating Sentient Greeting (Smooth crossfade on new spec) */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={greetingIndex}
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}
                    className="flex flex-col items-center gap-2.5"
                  >
                    <h1 className="font-editorial text-balance text-[48px] leading-[1.05] text-[var(--text-primary)]">
                      {greeting.headline}
                    </h1>
                    <p className="max-w-md text-pretty text-sm leading-[1.55] text-[var(--text-secondary)]">
                      {greeting.subtitle}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Staggered Starter Cards */}
                <div className="grid w-full gap-3 sm:grid-cols-3">
                  {STARTER_PROMPTS.map((starter, idx) => (
                    <motion.button
                      key={starter.title}
                      data-liquid=""
                      type="button"
                      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: reduceMotion ? 0 : idx * 0.045,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                      onClick={() => handleStarterClick(starter)}
                      className="surface-card hover-lift flex flex-col items-start gap-1.5 rounded-2xl p-4 text-left hover:border-[var(--accent-primary)]/35"
                    >
                      <span
                        className={cn(
                          "font-mono text-[10px] font-medium tracking-[0.06em]",
                          starter.critique
                            ? "text-[var(--accent-primary)]"
                            : "text-[var(--text-muted)]"
                        )}
                      >
                        {starter.eyebrow}
                      </span>
                      <span className="text-[13px] font-medium leading-[1.3] text-[var(--text-primary)]">
                        {starter.title}
                      </span>
                      <p className="text-pretty text-xs leading-[1.45] text-[var(--text-muted)]">
                        {starter.detail}
                      </p>
                    </motion.button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg, msgIdx) =>
                msg.role === "user" ? (
                  <motion.article
                    key={msg.id}
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                    className="flex flex-col items-end gap-1.5"
                  >
                    <div className="flex items-center gap-2 pr-1">
                      <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                        {formatTime(msg.createdAt)}
                      </span>
                      <span className="text-xs font-medium text-[var(--text-secondary)]">
                        You
                      </span>
                    </div>
                    <div className="surface-card max-w-[82%] select-text rounded-2xl px-4 py-3 text-sm leading-[1.55] text-[var(--text-primary)]">
                      <MarkdownRenderer content={msg.rawContent} tone="primary" />
                    </div>
                  </motion.article>
                ) : (
                  <AssistantMessageBlock
                    key={msg.id}
                    message={msg}
                    previousUserPrompt={
                      messages
                        .slice(0, msgIdx)
                        .reverse()
                        .find((m) => m.role === "user")?.rawContent
                    }
                    targetBrand={currentModel.brand}
                    targetModelLabel={`${currentModel.familyLabel} · ${currentModel.displayName}`}
                    sessionTitle={activeSession?.title ?? "frame-specification"}
                    isArtifactOpen={activeArtifactMessageId === msg.id}
                    onOpenArtifact={() => openArtifact(msg.id)}
                    onSubmitDiscovery={(summary) => void sendPrompt(summary)}
                  />
                )
              )
            )}
            <div ref={scrollEndRef} />
          </div>
        </main>

        {/* Smart Scroll Jump-to-Latest Pill */}
        <AnimatePresence>
          {!isAtBottom && messages.length > 0 ? (
            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }}
              transition={
                reduceMotion
                  ? { duration: 0.14 }
                  : { type: "spring", bounce: 0, duration: 0.28 }
              }
              className="pointer-events-none absolute inset-x-0 bottom-[148px] z-20 flex justify-center"
            >
              <button
                type="button"
                onClick={jumpToLatest}
                className="liquid-glass-pill tactile-press pointer-events-auto inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
              >
                <ArrowDown className="size-3.5 text-[var(--accent-primary)]" />
                <span>Jump to latest</span>
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Floating Liquid Glass Composer Capsule */}
        <footer className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-6 pb-5">
          <div
            data-liquid=""
            className="liquid-glass-composer pointer-events-auto mx-auto flex w-full max-w-[740px] flex-col gap-2 rounded-[24px] p-2.5"
          >
            <Textarea
              ref={textareaRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder={
                critiqueMode
                  ? "Describe a UI decision or component to audit…"
                  : `Describe what to build for ${currentModel.displayName}…`
              }
              rows={1}
              className="min-h-[44px] max-h-40 w-full resize-none border-0 bg-transparent dark:bg-transparent px-3 py-[11px] text-sm leading-[22px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] shadow-none focus-visible:ring-0"
            />

            <div className="flex items-center justify-between gap-2 px-1.5 pb-0.5">
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-well)] px-2.5 py-1 text-[var(--text-secondary)]">
                  <BrandIcon brand={currentStack.brand} className="size-3" />
                  <span>{currentStack.shortLabel}</span>
                </span>
                {deepBlueprint ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-apple)]/35 bg-[var(--accent-apple-soft)] px-2.5 py-1 text-[var(--accent-apple)]">
                    Full Spec A–Z
                  </span>
                ) : null}
                {critiqueMode ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-primary)]/35 bg-[var(--accent-primary-soft)] px-2.5 py-1 text-[var(--accent-primary)]">
                    Design Audit
                  </span>
                ) : null}
              </div>

              <div className="flex items-center gap-2">
                {isGenerating ? (
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon-sm"
                    onClick={stopGeneration}
                    aria-label="Stop generation"
                    className="size-9 rounded-full"
                  >
                    <Square className="size-3.5" />
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="icon-sm"
                    disabled={!draft.trim()}
                    onClick={handleSend}
                    aria-label="Send prompt"
                    className="size-9 rounded-full bg-[var(--accent-primary)] text-[var(--primary-foreground)] hover:bg-[var(--accent-primary-hover)] disabled:opacity-35"
                  >
                    <ArrowUp className="size-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </footer>
        </div>

        {/* Claude Artifacts / Gemini Canvas Right Specification Document Pane */}
        <AnimatePresence initial={false}>
          {activeArtifactMessage ? (
            <ArtifactPane
              key={activeArtifactMessage.id}
              title={activeSession?.title ?? "Blueprint Specification"}
              handoffPrompt={activeArtifactMessage.parsed?.handoffPrompt ?? ""}
              breakdown={activeArtifactMessage.breakdown}
              targetBrand={currentModel.brand}
              targetModelLabel={`${currentModel.familyLabel} · ${currentModel.displayName}`}
              isStreaming={Boolean(activeArtifactMessage.parsed?.handoffStreaming)}
              isRefining={Boolean(activeArtifactMessage.isRefining)}
              onClose={closeArtifact}
            />
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
