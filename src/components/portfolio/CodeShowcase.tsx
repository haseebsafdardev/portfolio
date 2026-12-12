import { Highlight, type PrismTheme } from "prism-react-renderer";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Check, Copy, FileCode2 } from "lucide-react";
import { toast } from "sonner";
import type { CodeLanguage, CodeSnippet } from "@/data/portfolio";
import { cn } from "@/lib/utils";

// Token colors come from CSS variables, so code follows the active theme.
const tokenTheme: PrismTheme = {
  plain: { color: "var(--code-fg)", backgroundColor: "transparent" },
  styles: [
    { types: ["comment", "prolog", "doctype", "cdata"], style: { color: "var(--code-comment)", fontStyle: "italic" } },
    { types: ["keyword", "builtin", "important", "atrule", "selector"], style: { color: "var(--code-keyword)" } },
    { types: ["string", "char", "attr-value", "regex", "inserted"], style: { color: "var(--code-string)" } },
    { types: ["function", "class-name", "tag", "annotation"], style: { color: "var(--code-function)" } },
    { types: ["number", "boolean", "constant", "symbol"], style: { color: "var(--code-number)" } },
    { types: ["punctuation", "operator"], style: { color: "var(--code-punct)" } },
  ],
};

const PRISM_LANG: Record<CodeLanguage, string> = {
  kotlin: "kotlin",
  tsx: "tsx",
  python: "python",
  csharp: "cpp",
  sql: "sql",
  json: "json",
};
const LABEL: Record<CodeLanguage, string> = {
  kotlin: "Kotlin",
  tsx: "TypeScript",
  python: "Python",
  csharp: "C#",
  sql: "SQL",
  json: "JSON",
};

export function CodeBlock({ snippet }: { snippet: CodeSnippet }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    toast.success("Code copied to clipboard");
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-code">
      <div className="flex items-center justify-between gap-3 border-b border-border/60 px-4 py-2.5">
        <span className="flex min-w-0 items-center gap-2 font-mono text-xs text-[var(--code-fg)]">
          <FileCode2 className="h-3.5 w-3.5 shrink-0 text-primary" />
          <span className="truncate">{snippet.title}</span>
          <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[10px] text-primary">{LABEL[snippet.language]}</span>
        </span>
        <button
          type="button"
          onClick={copy}
          className="flex shrink-0 items-center gap-1.5 rounded-full border border-border/60 px-2.5 py-1 font-mono text-[11px] text-[var(--code-fg)] transition-colors hover:border-primary hover:text-primary"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <Highlight code={snippet.code.trimEnd()} language={PRISM_LANG[snippet.language] ?? "tsx"} theme={tokenTheme}>
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre className={cn(className, "max-h-[440px] overflow-auto py-4 font-mono text-[12.5px] leading-relaxed")} style={style}>
            {tokens.map((line, i) => {
              const { key: _k, ...lineProps } = getLineProps({ line, key: i }) as ReturnType<typeof getLineProps> & { key?: unknown };
              return (
                <div key={i} {...lineProps} className="table-row">
                  <span className="table-cell select-none pl-4 pr-4 text-right text-[var(--code-comment)] opacity-60">{i + 1}</span>
                  <span className="table-cell pr-4">
                    {line.map((token, j) => {
                      const { key: _tk, ...tokenProps } = getTokenProps({ token, key: j }) as ReturnType<typeof getTokenProps> & { key?: unknown };
                      return <span key={j} {...tokenProps} />;
                    })}
                  </span>
                </div>
              );
            })}
          </pre>
        )}
      </Highlight>
    </div>
  );
}

/** Tabs of snippets — code on one side, explanation on the other. */
export function CodeShowcase({ snippets }: { snippets: CodeSnippet[] }) {
  const [active, setActive] = useState(0);
  const s = snippets[Math.min(active, snippets.length - 1)];
  if (!s) return null;
  return (
    <div>
      {snippets.length > 1 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {snippets.map((sn, i) => (
            <button
              key={`${sn.title}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "relative rounded-full px-4 py-1.5 font-mono text-xs transition-colors",
                i === active ? "text-primary-foreground" : "border border-border text-muted-foreground hover:text-foreground",
              )}
            >
              {i === active && <motion.span layoutId="snippet-tab" className="absolute inset-0 rounded-full bg-primary" />}
              <span className="relative">{sn.title}</span>
            </button>
          ))}
        </div>
      )}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className="grid gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]"
        >
          <CodeBlock snippet={s} />
          <div className="self-start rounded-2xl card-surface p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">Why it matters</p>
            <h4 className="mt-2 font-display text-xl font-bold">{s.title}</h4>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.explanation}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
