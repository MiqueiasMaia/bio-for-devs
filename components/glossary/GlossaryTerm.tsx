"use client";

import { useEffect, useRef, useState } from "react";
import type { LocalizedGlossaryEntry } from "@/lib/glossary";
import { useGlossary } from "./GlossaryProvider";

interface GlossaryTermProps {
  entry: LocalizedGlossaryEntry;
  children: React.ReactNode;
}

export default function GlossaryTerm({ entry, children }: GlossaryTermProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLSpanElement>(null);
  const {
    labels,
    markSeen,
    setActiveTermId,
    seenTermIds,
  } = useGlossary();
  const seen = seenTermIds.has(entry.id);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function toggle() {
    markSeen(entry.id);
    setActiveTermId(entry.id);
    setOpen((current) => !current);
  }

  return (
    <span ref={rootRef} className="relative inline-block">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className="rounded-none border-0 bg-transparent p-0 font-inherit underline decoration-dotted underline-offset-4 transition-colors"
        style={{
          color: seen ? "var(--color-text-secondary)" : "var(--color-accent-cyan)",
          textDecorationColor: seen
            ? "var(--color-border-bright)"
            : "var(--color-accent-cyan)",
        }}
      >
        {children}
      </button>
      {open && (
        <span
          role="dialog"
          aria-label={entry.label}
          className="absolute left-0 top-full z-[70] mt-2 flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-3 border p-4 text-left shadow-2xl"
          style={{
            backgroundColor: "var(--color-background)",
            borderColor: "var(--color-border-bright)",
            color: "var(--color-text-secondary)",
            boxShadow: "0 18px 50px rgba(0,0,0,0.45)",
          }}
        >
          <span
            className="font-brand text-xs font-bold uppercase tracking-widest"
            style={{ color: "var(--color-accent-green)" }}
          >
            {entry.label}
          </span>

          <GlossaryPopoverSection label={labels.definition}>
            {entry.definition}
          </GlossaryPopoverSection>
          <GlossaryPopoverSection label={labels.analogy}>
            {entry.analogy}
          </GlossaryPopoverSection>
          <GlossaryPopoverSection label={labels.pitfall}>
            {entry.pitfall}
          </GlossaryPopoverSection>
        </span>
      )}
    </span>
  );
}

function GlossaryPopoverSection({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <span className="block">
      <span
        className="mb-1 block font-brand text-[10px] uppercase tracking-widest"
        style={{ color: "var(--color-text-muted)" }}
      >
        {label}
      </span>
      <span className="block text-sm leading-relaxed">{children}</span>
    </span>
  );
}
