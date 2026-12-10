"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { useGlossary } from "@/components/glossary/GlossaryProvider";
import type { Heading } from "@/lib/mdx";

interface PartChapter {
  slug: string;
  number: string;
  title: string;
  current: boolean;
}

interface Props {
  partLabel: string;
  position: string;
  chapters: PartChapter[];
  headings: Heading[];
  locale: string;
}

/**
 * The chapter's two drawers: part contents and "on this page" (left), and the
 * glossary terms of this chapter (right). Opened by the pill buttons under
 * the header; Escape or the backdrop closes them.
 */
export default function ChapterDrawers({ partLabel, position, chapters, headings, locale }: Props) {
  const [open, setOpen] = useState<"toc" | "terms" | null>(null);
  const { entries, labels, activeTermId, setActiveTermId, markSeen } = useGlossary();
  const pt = locale === "pt";
  const active = entries.find((e) => e.id === activeTermId) ?? entries[0];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const pill = "inline-flex min-h-11 items-center gap-2.5 rounded-full px-[18px] text-[15px] font-semibold";
  const pillStyle = { backgroundColor: "var(--color-surface)", color: "var(--color-primary)" };
  const panel = "fixed top-0 bottom-0 z-[80] w-[min(400px,92vw)] overflow-y-auto px-7 py-8";
  const panelStyle = { backgroundColor: "var(--color-surface)", boxShadow: "0 8px 24px rgba(19, 28, 43, 0.12)" };
  const closeBtn = (
    <button type="button" aria-label={labels.close} onClick={() => setOpen(null)} className="ml-auto flex h-10 w-10 items-center justify-center rounded-full text-lg" style={{ backgroundColor: "var(--color-background)", color: "var(--color-text-primary)" }}>
      ×
    </button>
  );

  return (
    <>
      <div className="flex flex-wrap justify-between gap-3">
        <button type="button" className={pill} style={pillStyle} aria-expanded={open === "toc"} onClick={() => setOpen("toc")}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10" /></svg>
          {partLabel} · {position}
        </button>
        {entries.length > 0 && (
          <button type="button" className={pill} style={pillStyle} aria-expanded={open === "terms"} onClick={() => setOpen("terms")}>
            <span aria-hidden="true" className="font-bold">Aa</span>
            {pt ? "Termos" : "Terms"} · {entries.length}
          </button>
        )}
      </div>

      {open && <div className="fixed inset-0 z-[79]" style={{ backgroundColor: "rgba(19, 28, 43, 0.25)" }} onClick={() => setOpen(null)} />}

      {open === "toc" && (
        <aside className={`${panel} left-0`} style={panelStyle} aria-label={partLabel}>
          <div className="flex items-center">
            <p className="text-[15px] font-semibold" style={{ color: "var(--color-text-muted)" }}>{partLabel}</p>
            {closeBtn}
          </div>
          <ol className="mt-5 flex flex-col gap-1 text-base">
            {chapters.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/chapters/${c.slug}`}
                  aria-current={c.current ? "page" : undefined}
                  onClick={() => setOpen(null)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5"
                  style={c.current ? { backgroundColor: "var(--color-surface-hover)", color: "var(--color-primary)", fontWeight: 700 } : { color: "var(--color-text-secondary)" }}
                >
                  <span aria-hidden="true" className="h-2 w-2 flex-none rounded-full" style={c.current ? { backgroundColor: "var(--color-brand)" } : { boxShadow: "inset 0 0 0 1.5px var(--color-border-bright)" }} />
                  {c.number} {c.title}
                </Link>
              </li>
            ))}
          </ol>
          {headings.filter((h) => h.level === 2).length > 0 && (
            <>
              <p className="mt-8 text-[15px] font-semibold" style={{ color: "var(--color-text-muted)" }}>{pt ? "Nesta página" : "On this page"}</p>
              <ul className="mt-3 flex flex-col gap-2 text-[15px]">
                {headings.filter((h) => h.level === 2).map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} onClick={() => setOpen(null)} style={{ color: "var(--color-text-secondary)" }}>{h.text}</a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </aside>
      )}

      {open === "terms" && (
        <aside className={`${panel} right-0`} style={panelStyle} aria-label={labels.chapterTerms}>
          <div className="flex items-center">
            <p className="text-[15px] font-semibold" style={{ color: "var(--color-text-muted)" }}>{labels.chapterTerms}</p>
            {closeBtn}
          </div>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {entries.map((e) => (
              <button
                key={e.id}
                type="button"
                aria-pressed={e.id === active?.id}
                onClick={() => { setActiveTermId(e.id); markSeen(e.id); }}
                className="rounded-full px-3 py-1 text-sm font-semibold"
                style={e.id === active?.id ? { backgroundColor: "var(--color-primary)", color: "var(--color-on-primary)" } : { backgroundColor: "var(--color-background)", color: "var(--color-text-secondary)" }}
              >
                {e.label}
              </button>
            ))}
          </div>
          {active && (
            <div className="mt-6 rounded-xl px-5 py-5" style={{ backgroundColor: "var(--color-background)" }}>
              <p className="text-xl font-bold" style={{ color: "var(--color-primary)" }}>{active.label}</p>
              {([["definition", active.definition], ["analogy", active.analogy], ["pitfall", active.pitfall]] as const).map(([k, v]) => (
                <div key={k} className="mt-3">
                  <p className="text-[13px] font-semibold" style={{ color: "var(--color-text-muted)" }}>{labels[k]}</p>
                  <p className="mt-0.5 text-base leading-relaxed" style={{ color: "var(--color-text-primary)" }}>{v}</p>
                </div>
              ))}
            </div>
          )}
        </aside>
      )}
    </>
  );
}
