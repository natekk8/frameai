import { useState } from 'react'
import { motion } from 'motion/react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import {
  Check,
  Code2,
  Copy,
  Download,
  FileText,
  Palette,
  X,
} from 'lucide-react'
import type { BlueprintArtifact } from '@/lib/frameParser'
import { cn } from '@/lib/utils'
import { ScrollArea } from '@/components/ui/scroll-area'

interface BlueprintPanelProps {
  artifact: BlueprintArtifact
  onClose: () => void
}

type InspectorTab = 'rendered' | 'raw' | 'tokens'

export function BlueprintPanel({ artifact, onClose }: BlueprintPanelProps) {
  const [tab, setTab] = useState<InspectorTab>('rendered')
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(artifact.rawPrompt)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // ignore clipboard errors
    }
  }

  const handleDownload = () => {
    const blob = new Blob([artifact.rawPrompt], {
      type: 'text/markdown;charset=utf-8',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${artifact.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-blueprint.md`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <motion.aside
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 24 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-full w-full lg:w-[480px] xl:w-[540px] shrink-0 flex-col border-l border-border bg-surface"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary shrink-0" />
            <h3 className="truncate font-display text-[15px] font-medium text-foreground">
              {artifact.title}
            </h3>
          </div>
          <div className="mt-0.5 text-[11px] text-muted-foreground">
            {artifact.targetModel}
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all active:scale-[0.97]',
              copied
                ? 'border-primary/45 bg-accent text-primary'
                : 'border-border bg-elevated text-foreground hover:bg-hover',
            )}
          >
            {copied ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            title="Download Markdown"
            aria-label="Download Markdown"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-elevated text-muted-foreground hover:bg-hover hover:text-foreground active:scale-95 transition-all"
          >
            <Download className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onClose}
            title="Close Blueprint"
            aria-label="Close Blueprint"
            className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-hover hover:text-foreground active:scale-95 transition-all"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Sliding Segmented Tabs */}
      <div className="flex items-center gap-1 border-b border-border px-4 py-2 bg-canvas/35">
        {[
          { id: 'rendered' as const, label: 'Preview', icon: FileText },
          { id: 'raw' as const, label: 'Markdown', icon: Code2 },
          { id: 'tokens' as const, label: 'Tokens', icon: Palette },
        ].map((item) => {
          const Icon = item.icon
          const active = tab === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={cn(
                'relative z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                active
                  ? 'text-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {active && (
                <motion.span
                  layoutId="blueprint-tab-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 -z-10 rounded-full bg-elevated border border-border shadow-2xs"
                />
              )}
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>

      {/* Content */}
      <ScrollArea className="flex-1 min-h-0">
        <div className="p-5">
          {tab === 'rendered' && (
            <div className="frame-prose">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {artifact.rawPrompt}
              </ReactMarkdown>
            </div>
          )}

          {tab === 'raw' && (
            <pre className="rounded-2xl border border-border bg-canvas p-4 font-mono text-xs leading-relaxed text-foreground/90 whitespace-pre-wrap break-words">
              {artifact.rawPrompt}
            </pre>
          )}

          {tab === 'tokens' && (
            <div className="space-y-3">
              <div className="text-xs text-muted-foreground leading-relaxed">
                Color tokens and surface hierarchy extracted from this blueprint.
              </div>
              <div className="grid gap-2.5">
                {artifact.tokens.map((tok) => (
                  <div
                    key={tok.name}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-canvas/70 p-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="h-9 w-9 shrink-0 rounded-xl border border-white/15"
                        style={{ backgroundColor: tok.swatch }}
                      />
                      <div className="min-w-0">
                        <div className="truncate font-mono text-xs font-medium text-foreground">
                          {tok.name}
                        </div>
                        <div className="truncate font-mono text-[11px] text-muted-foreground">
                          {tok.value}
                        </div>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      {tok.contrast && (
                        <div className="rounded-full bg-accent px-2 py-0.5 font-mono text-[10px] text-accent-foreground">
                          {tok.contrast}
                        </div>
                      )}
                      <div className="mt-0.5 text-[10px] text-muted-foreground">
                        {tok.role}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
    </motion.aside>
  )
}
