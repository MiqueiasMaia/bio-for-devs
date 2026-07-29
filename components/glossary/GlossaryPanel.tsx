"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useGlossary } from "./GlossaryProvider";

export default function GlossaryPanel() {
  const [openMobile, setOpenMobile] = useState(false);
  const {
    activeTermId,
    entries,
    labels,
    seenTermIds,
    setActiveTermId,
  } = useGlossary();

  const activeEntry = useMemo(
    () => entries.find((entry) => entry.id === activeTermId) ?? entries[0] ?? null,
    [activeTermId, entries]
  );

  if (entries.length === 0) return null;

  return (
    <>
      <div className="hidden lg:block">
        <PanelContent
          activeId={activeEntry?.id ?? null}
          labels={labels}
          entries={entries}
          seenTermIds={seenTermIds}
          onSelect={setActiveTermId}
        />
      </div>

      <button
        type="button"
        onClick={() => setOpenMobile((value) => !value)}
        aria-expanded={openMobile}
        className="fixed bottom-4 right-4 z-[75] border px-3 py-2 font-brand text-xs uppercase tracking-widest lg:hidden"
        style={{
          backgroundColor: "var(--color-background)",
          borderColor: "var(--color-border-bright)",
          color: "var(--color-accent-green)",
        }}
      >
        {labels.open}
      </button>

      {openMobile && (
        <div
          className="fixed inset-x-3 bottom-16 z-[75] max-h-[70vh] overflow-auto border p-4 lg:hidden"
          style={{
            backgroundColor: "var(--color-background)",
            borderColor: "var(--color-border-bright)",
          }}
        >
          <div className="mb-3 flex items-center justify-between">
            <p
              className="font-brand text-xs uppercase tracking-widest"
              style={{ color: "var(--color-text-muted)" }}
            >
              {labels.title}
            </p>
            <button
              type="button"
              onClick={() => setOpenMobile(false)}
              className="font-brand text-xs uppercase"
              style={{ color: "var(--color-text-muted)" }}
            >
              {labels.close}
            </button>
          </div>

          <PanelContent
            activeId={activeEntry?.id ?? null}
            labels={labels}
            entries={entries}
            seenTermIds={seenTermIds}
            onSelect={setActiveTermId}
          />
        </div>
      )}
    </>
  );
}

function PanelContent({
  activeId,
  entries,
  labels,
  onSelect,
  seenTermIds,
}: {
  activeId: string | null;
  entries: ReturnType<typeof useGlossary>["entries"];
  labels: ReturnType<typeof useGlossary>["labels"];
  onSelect: (id: string) => void;
  seenTermIds: Set<string>;
}) {
  const activeEntry = entries.find((entry) => entry.id === activeId) ?? entries[0];

  return (
    <div className="space-y-4">
      <p
        className="font-brand text-xs uppercase tracking-widest"
        style={{ color: "var(--color-text-muted)" }}
      >
        {labels.chapterTerms}
      </p>

      <div className="max-h-48 overflow-auto border" style={{ borderColor: "var(--color-border)" }}>
        {entries.map((entry) => {
          const selected = entry.id === activeEntry?.id;
          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => onSelect(entry.id)}
              className="flex w-full items-center justify-between border-b px-3 py-2 text-left font-brand text-xs"
              style={{
                borderColor: "var(--color-border)",
                color: selected ? "var(--color-accent-green)" : "var(--color-text-secondary)",
                backgroundColor: selected ? "var(--color-surface)" : "transparent",
              }}
            >
              <span>{entry.label}</span>
              {seenTermIds.has(entry.id) && (
                <span style={{ color: "var(--color-text-muted)" }}>{labels.seen}</span>
              )}
            </button>
          );
        })}
      </div>

      {activeEntry && (
        <div className="space-y-3 border p-3" style={{ borderColor: "var(--color-border)" }}>
          <p
            className="font-brand text-xs uppercase tracking-widest"
            style={{ color: "var(--color-accent-green)" }}
          >
            {activeEntry.label}
          </p>
          <PanelSection label={labels.definition}>{activeEntry.definition}</PanelSection>
          <PanelSection label={labels.analogy}>{activeEntry.analogy}</PanelSection>
          <PanelSection label={labels.pitfall}>{activeEntry.pitfall}</PanelSection>
        </div>
      )}
    </div>
  );
}

function PanelSection({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  return (
    <div>
      <p
        className="mb-1 font-brand text-[10px] uppercase tracking-widest"
        style={{ color: "var(--color-text-muted)" }}
      >
        {label}
      </p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
        {children}
      </p>
    </div>
  );
}
