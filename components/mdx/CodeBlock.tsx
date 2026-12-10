import React from "react";

interface CodeBlockProps {
  children?: React.ReactNode;
  filename?: string;
  language?: string;
  className?: string;
}

/** Code block on a deep-navy panel, in Source Code Pro. */
export default function CodeBlock({ children, filename, language, className }: CodeBlockProps) {
  const lang = language ?? (className?.replace("language-", "") || "");
  return (
    <figure className="my-7 overflow-hidden rounded-2xl" style={{ backgroundColor: "var(--color-code)" }}>
      {(filename || lang) && (
        <figcaption className="flex items-center justify-between px-5 pt-3 text-[13px] font-semibold" style={{ color: "rgba(243, 244, 246, 0.6)" }}>
          <span>{filename ?? lang}</span>
          {filename && lang && <span>{lang}</span>}
        </figcaption>
      )}
      <pre className="overflow-x-auto px-5 py-4 font-mono text-[15px] leading-[1.7]" style={{ color: "#E6EAF0" }}>
        <code>{children}</code>
      </pre>
    </figure>
  );
}

export function InlineCode({ children }: { children?: React.ReactNode }) {
  return (
    <code
      className="rounded-md px-1.5 py-0.5 font-mono text-[0.85em]"
      style={{ backgroundColor: "var(--color-surface-hover)", color: "var(--color-primary)" }}
    >
      {children}
    </code>
  );
}
