import { Cpu, Moon, RotateCcw, Sun } from 'lucide-react'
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
      <DialogContent className="sm:max-w-[460px] bg-surface border-border">
        <DialogHeader>
          <DialogTitle className="font-display text-xl font-medium">
            Frame Studio Settings
          </DialogTitle>
          <DialogDescription>
            Configure your local WebGPU runtime, appearance, and default target coding model.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-3 space-y-5">
          {/* Theme */}
          <div>
            <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground block mb-2">
              Surface Theme
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={cn(
                  'flex items-center gap-2.5 rounded-xl border p-3 text-left text-xs transition-colors',
                  theme === 'dark'
                    ? 'border-primary/50 bg-accent text-foreground'
                    : 'border-border bg-canvas/60 text-muted-foreground hover:text-foreground'
                )}
              >
                <Moon className="h-4 w-4 text-primary" />
                <div>
                  <div className="font-medium text-foreground">Obsidian Dusk</div>
                  <div className="text-[11px] text-muted-foreground">8.0:1 AAA Accent</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setTheme('light')}
                className={cn(
                  'flex items-center gap-2.5 rounded-xl border p-3 text-left text-xs transition-colors',
                  theme === 'light'
                    ? 'border-primary/50 bg-accent text-foreground'
                    : 'border-border bg-canvas/60 text-muted-foreground hover:text-foreground'
                )}
              >
                <Sun className="h-4 w-4 text-primary" />
                <div>
                  <div className="font-medium text-foreground">Warm Paper</div>
                  <div className="text-[11px] text-muted-foreground">Editorial Light</div>
                </div>
              </button>
            </div>
          </div>

          {/* Default target model */}
          <div>
            <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground block mb-2">
              Default Target Coding Model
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
          <div className="rounded-xl border border-border bg-canvas/70 p-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                <Cpu className="h-4 w-4 text-primary" />
                <span>Local Engine (Simulated)</span>
              </div>
              <span className="font-mono text-[10px] text-primary">WebGPU Ready</span>
            </div>
            <p className="mt-1.5 text-[11px] text-muted-foreground leading-relaxed">
              Running <span className="font-mono text-foreground/85">Qwen3.5-4B-Frame-q4f16.onnx</span> mock adapter.
              Ready for direct 1-file swap with <span className="font-mono">onnxruntime-web</span> / WebGPU.
            </p>
            <button
              type="button"
              onClick={replayOnboarding}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-border bg-elevated px-3 py-1.5 text-xs font-medium text-foreground hover:bg-hover transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5 text-primary" />
              <span>Replay WebGPU Onboarding</span>
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
