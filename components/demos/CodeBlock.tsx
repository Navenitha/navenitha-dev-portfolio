"use client";

import { Check, Copy } from "lucide-react";
import { Fragment, useMemo, useState } from "react";

export type Language = "java" | "tsx" | "json";

const KEYWORDS: Record<Language, string[]> = {
  java: [
    "package", "import", "public", "private", "protected", "final", "static", "class", "record", "interface",
    "return", "new", "void", "extends", "implements", "throws", "throw", "if", "else", "this", "var", "null",
    "true", "false",
  ],
  tsx: [
    "import", "from", "export", "default", "function", "const", "let", "return", "type", "interface", "if",
    "else", "true", "false", "null", "undefined", "as", "new",
  ],
  json: ["true", "false", "null"],
};

type Tok = { t: string; c?: string };

/** Minimal, dependency-free tokenizer — enough for clean highlighting of short snippets. */
function tokenize(src: string, lang: Language): Tok[] {
  const kw = new Set(KEYWORDS[lang]);
  const out: Tok[] = [];
  const re =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(@[A-Za-z]+)|(\b\d+(?:\.\d+)?\b)|(<\/?[A-Za-z][\w.]*)|([A-Za-z_$][\w$]*)|(\s+|.)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    const [full, com, str, ann, num, tag, ident] = m;
    if (com) out.push({ t: full, c: "tok-com" });
    else if (str) {
      // JSON keys: a string followed by a colon
      const isKey = lang === "json" && /^\s*:/.test(src.slice(re.lastIndex));
      out.push({ t: full, c: isKey ? "tok-fn" : "tok-str" });
    } else if (ann) out.push({ t: full, c: lang === "java" ? "tok-ann" : undefined });
    else if (num) out.push({ t: full, c: "tok-num" });
    else if (tag && lang === "tsx") out.push({ t: full, c: "tok-tag" });
    else if (tag) {
      // Generics in Java (e.g. ResponseEntity<Dto>) — split the bracket from the type name
      const pre = full.startsWith("</") ? "</" : "<";
      out.push({ t: pre });
      const name = full.slice(pre.length);
      out.push({ t: name, c: /^[A-Z]/.test(name) ? "tok-type" : undefined });
    }
    else if (ident) {
      const next = src.slice(re.lastIndex);
      if (kw.has(full)) out.push({ t: full, c: "tok-kw" });
      else if (/^[A-Z]/.test(full)) out.push({ t: full, c: "tok-type" });
      else if (/^\s*\(/.test(next)) out.push({ t: full, c: "tok-fn" });
      else if (lang === "tsx" && /^=[{"]/.test(next)) out.push({ t: full, c: "tok-attr" });
      else out.push({ t: full });
    } else out.push({ t: full });
  }
  return out;
}

export function CodeBlock({
  code,
  language,
  filename,
  compact = false,
  highlightLines = [],
}: {
  code: string;
  language: Language;
  filename?: string;
  compact?: boolean;
  highlightLines?: number[];
}) {
  const [copied, setCopied] = useState(false);
  const lines = useMemo(() => {
    const toks = tokenize(code, language);
    const result: Tok[][] = [[]];
    toks.forEach((tok) => {
      const parts = tok.t.split("\n");
      parts.forEach((p, i) => {
        if (i > 0) result.push([]);
        if (p) result[result.length - 1].push({ t: p, c: tok.c });
      });
    });
    return result;
  }, [code, language]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-bg/80">
      {filename && (
        <div className="flex items-center justify-between border-b border-line bg-surface-2/50 px-4 py-2">
          <span className="font-mono text-[11px] text-muted">{filename}</span>
          <button
            type="button"
            onClick={copy}
            className="inline-flex min-h-8 items-center gap-1.5 rounded-md px-2 font-mono text-[11px] text-muted transition-colors hover:text-fg"
            aria-label="Copy code"
          >
            {copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      )}
      <pre
        className={`overflow-x-auto font-mono leading-[1.7] text-fg-soft ${compact ? "max-h-72 p-4 text-[12px]" : "p-4 text-[12.5px] sm:p-5 sm:text-[13px]"}`}
        tabIndex={0}
        aria-label={filename ? `Code: ${filename}` : "Code sample"}
      >
        <code>
          {lines.map((line, i) => (
            <div
              key={i}
              className={`-mx-4 px-4 sm:-mx-5 sm:px-5 ${highlightLines.includes(i + 1) ? "bg-accent-soft" : ""}`}
            >
              {!compact && (
                <span className="mr-5 inline-block w-5 text-right text-faint select-none" aria-hidden>
                  {i + 1}
                </span>
              )}
              {line.length === 0 ? "\u00a0" : line.map((tok, j) => (
                <Fragment key={j}>{tok.c ? <span className={tok.c}>{tok.t}</span> : tok.t}</Fragment>
              ))}
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
