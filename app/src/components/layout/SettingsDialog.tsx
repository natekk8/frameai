import { Moon, RotateCcw, Sun } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useStudioStore } from '@/store/useStudioStore'
import { TARGET_MODELS } from '@/lib/adapters'
import { cn } from '@/lib/utils'

export function SettingsDialog() {
  const {
    settingsOpen,
    setSettingsOpen,
    theme,
    setTheme,
    selectedTargetModel,
    setSelectedTargetModel,
    replayOnboarding,
  } = useStudioStore()

  return (
    <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
      <DialogContent className="sm:max-w-[440px] rounded-[24px] bg-surface border-border">
        <DialogHeader>
          <DialogTitle className="font-display text-xl font-medium">
            Settings
          </DialogTitle>
          <DialogDescription>
            Customize appearance, target model, and local runtime preferences.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-3 space-y-5">
          {/* Appearance */}
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-2">
              Appearance
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={cn(
                  'flex items-center gap-2.5 rounded-2xl border p-3 text-left text-xs transition-all duration-150 active:scale-[0.985]',
                  theme === 'dark'
                    ? 'border-primary/45 bg-accent/80 text-foreground'
                    : 'border-border bg-canvas/55 text-muted-foreground hover:text-foreground',
                )}
              >
                <Moon className="h-4 w-4 text-primary" />
                <div>
                  <div className="font-medium text-foreground">Dark</div>
                  <div className="text-[11px] text-muted-foreground">
                    Warm charcoal
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setTheme('light')}
                className={cn(
                  'flex items-center gap-2.5 rounded-2xl border p-3 text-left text-xs transition-all duration-150 active:scale-[0.985]',
                  theme === 'light'
                    ? 'border-primary/45 bg-accent/80 text-foreground'
                    : 'border-border bg-canvas/55 text-muted-foreground hover:text-foreground',
                )}
              >
                <Sun className="h-4 w-4 text-primary" />
                <div>
                  <div className="font-medium text-foreground">Light</div>
                  <div className="text-[11px] text-muted-foreground">
                    Warm paper
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Default target model */}
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-2">
              Default target model
            </label>
            <select
              value={selectedTargetModel}
              onChange={(e) => setSelectedTargetModel(e.target.value)}
              className="h-10 w-full rounded-xl border border-input bg-canvas px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {TARGET_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} — {m.familyLabel}
                </option>
              ))}
            </select>
          </div>

          {/* Local runtime info */}
          <div className="rounded-2xl border border-border bg-canvas/60 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                <span className="size-2 rounded-full bg-primary" />
                <span>Frame 1 Preview</span>
              </div>
              <span className="text-[11px] text-muted-foreground">Local</span>
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
              Running locally in your workspace with tailored prompt adapters for Claude, Gemini, and ChatGPT.
            </p>
            <button
              type="button"
              onClick={replayOnboarding}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-elevated px-3.5 py-1.5 text-xs font-medium text-foreground hover:bg-hover active:scale-[0.98] transition-all"
            >
              <RotateCcw className="h-3.5 w-3.5 text-primary" />
              <span>Replay setup</span>
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
