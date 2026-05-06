import React from "react";

interface CodeBlockProps {
  children?: React.ReactNode;
  filename?: string;
  language?: string;
  className?: string;
}

export default function CodeBlock({ children, filename, language, className }: CodeBlockProps) {
  const lang = language ?? (className?.replace("language-", "") || "");

  return (
    <div className="my-6">
      {(filename || lang) && (
        <div
          className="flex items-center justify-between border border-b-0 px-4 py-2 font-mono text-xs"
          style={{
            backgroundColor: "var(--color-surface)",
            borderColor: "var(--color-border)",
            color: "var(--color-text-muted)",
          }}
        >
          <span>{filename ?? lang}</span>
          {filename && lang && (
            <span style={{ color: "var(--color-accent-cyan)" }}>{lang}</span>
          )}
        </div>
      )}
      <pre
        className="overflow-x-auto px-5 py-4 font-mono text-sm leading-relaxed border"
        style={{
          backgroundColor: "var(--color-surface)",
          borderColor: "var(--color-border)",
          color: "var(--color-text-primary)",
        }}
      >
        <code>{children}</code>
      </pre>
    </div>
  );
}

export function InlineCode({ children }: { children?: React.ReactNode }) {
  return (
    <code
      className="font-mono text-[0.875em] px-1.5 py-0.5 border"
      style={{
        backgroundColor: "var(--color-surface)",
        borderColor: "var(--color-border)",
        color: "var(--color-accent-cyan)",
      }}
    >
      {children}
    </code>
  );
}
