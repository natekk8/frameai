import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Check, Copy } from "lucide-react";
import { copyToClipboard } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

interface MarkdownRendererProps {
  content: string;
  className?: string;
  tone?: "default" | "primary";
}

function CodeBlock({
  language,
  code,
}: {
  language?: string;
  code: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(code);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-well)] px-3 py-1.5">
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          {language || "spec"}
        </span>
        <button
          type="button"
          onClick={() => void handleCopy()}
          className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)] transition-colors duration-150 hover:bg-[var(--bg-well-hover)] hover:text-[var(--text-primary)]"
        >
          {copied ? <Check className="size-3 text-[var(--accent-emerald)]" /> : <Copy className="size-3" />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-[1.6] text-[var(--text-primary)]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function MarkdownRenderer({
  content,
  className,
  tone = "default",
}: MarkdownRendererProps) {
  const bodyTone =
    tone === "primary" ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]";

  return (
    <div
      className={cn(
        "min-w-0 select-text break-words text-sm leading-[1.65]",
        bodyTone,
        className
      )}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="mt-5 mb-2.5 text-balance text-lg font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--text-primary)] first:mt-0">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="mt-5 mb-2 text-balance text-[15px] font-semibold leading-[1.3] tracking-[-0.015em] text-[var(--text-primary)] first:mt-0">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-4 mb-1.5 text-sm font-medium leading-[1.35] text-[var(--text-primary)]">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className={cn("my-2 text-pretty leading-[1.65] first:mt-0 last:mb-0", bodyTone)}>
              {children}
            </p>
          ),
          ul: ({ children }) => (
            <ul className="my-2 flex flex-col gap-1.5 pl-4 list-disc marker:text-[var(--text-muted)]">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="my-2 flex flex-col gap-1.5 pl-4 list-decimal marker:font-mono marker:text-xs marker:text-[var(--text-muted)]">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className={cn("text-pretty leading-[1.6]", bodyTone)}>
              {children}
            </li>
          ),
          strong: ({ children }) => (
            <strong className="font-medium text-[var(--text-primary)]">
              {children}
            </strong>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-3 border-l-2 border-[var(--accent-primary)]/60 pl-3.5 text-[var(--text-secondary)]">
              {children}
            </blockquote>
          ),
          hr: () => <hr className="my-4 border-[var(--border-subtle)]" />,
          table: ({ children }) => (
            <div className="my-3 overflow-x-auto rounded-xl border border-[var(--border-subtle)]">
              <table className="w-full border-collapse text-left text-xs">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-well)] text-[11px] uppercase tracking-[0.04em] text-[var(--text-muted)]">
              {children}
            </thead>
          ),
          th: ({ children }) => (
            <th className="px-3 py-2 font-medium">{children}</th>
          ),
          td: ({ children }) => (
            <td className="border-t border-[var(--border-subtle)] px-3 py-2 font-mono text-[11.5px] tabular-nums text-[var(--text-secondary)]">
              {children}
            </td>
          ),
          code: ({ className: codeClass, children }) => {
            const match = /language-([\w-]+)/.exec(codeClass || "");
            const raw = String(children).replace(/\n$/, "");
            const isBlock = Boolean(match) || raw.includes("\n");
            if (isBlock) {
              return <CodeBlock language={match?.[1]} code={raw} />;
            }
            return (
              <code className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-well)] px-1.5 py-0.5 font-mono text-[12px] text-[var(--text-primary)]">
                {children}
              </code>
            );
          },
          pre: ({ children }) => <>{children}</>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
