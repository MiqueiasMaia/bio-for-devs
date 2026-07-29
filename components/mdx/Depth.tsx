"use client";

import { useState } from "react";

interface DepthProps {
  title?: string;
  children: React.ReactNode;
}

export default function Depth({ title, children }: DepthProps) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="my-6 border font-brand text-sm"
      style={{ borderColor: "var(--color-border)" }}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-3 px-4 py-3 text-left text-xs uppercase tracking-widest transition-colors"
        style={{
          backgroundColor: open
            ? "rgba(0,255,157,0.04)"
            : "var(--color-surface)",
          color: open ? "var(--color-accent-green)" : "var(--color-text-muted)",
          borderBottom: open ? "1px solid var(--color-border)" : "none",
        }}
      >
        <span
          className="transition-transform duration-200"
          style={{ display: "inline-block", transform: open ? "rotate(90deg)" : "rotate(0deg)" }}
        >
          ▶
        </span>
        <span style={{ color: "var(--color-accent-green)", marginRight: 2 }}>⬇</span>
        <span>{title ?? "Go deeper"}</span>
      </button>

      {open && (
        <div
          className="px-5 py-4 text-[0.8125rem] leading-relaxed"
          style={{
            color: "var(--color-text-secondary)",
            backgroundColor: "rgba(0,255,157,0.015)",
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}
