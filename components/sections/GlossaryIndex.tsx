"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import type { LocalizedGlossaryEntry } from "@/lib/glossary";

const CATS = ["all", "cell", "genetics", "omics", "statistics", "immunology", "neuroscience"] as const;
type Cat = (typeof CATS)[number];

const letterOf = (label: string) =>
  label.normalize("NFD").replace(/[̀-ͯ]/g, "").charAt(0).toUpperCase();

/**
 * The glossary page: terms grouped by first letter on the left, the selected
 * term's definition, analogy and pitfall on the right. The selection lives in
 * the URL hash (#term-id), so each term can be linked.
 */
export default function GlossaryIndex({ entries, locale }: { entries: LocalizedGlossaryEntry[]; locale: string }) {
  const t = useTranslations("glossary");
  const [cat, setCat] = useState<Cat>("all");
  const [query, setQuery] = useState("");
  const [selId, setSelId] = useState<string>(entries[0]?.id ?? "");

  // Select the term named in the URL hash, now and when it changes.
  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (entries.some((e) => e.id === id)) setSelId(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [entries]);

  const q = query.trim().toLocaleLowerCase();
  const list = entries.filter(
    (e) => (cat === "all" || e.category === cat) && (!q || `${e.label} ${e.definition}`.toLocaleLowerCase().includes(q)),
  );
  const sel = list.find((e) => e.id === selId) ?? list[0] ?? entries.find((e) => e.id === selId) ?? entries[0];

  const groups: { letter: string; items: LocalizedGlossaryEntry[] }[] = [];
  for (const e of list) {
    const L = letterOf(e.label);
    const last = groups[groups.length - 1];
    if (last && last.letter === L) last.items.push(e);
    else groups.push({ letter: L, items: [e] });
  }

  const count = (c: Cat) => (c === "all" ? entries.length : entries.filter((e) => e.category === c).length);
  const select = (id: string) => {
    setSelId(id);
    window.history.replaceState(null, "", `#${id}`);
    // On narrow screens the definition sits below the list: bring it into view.
    if (!window.matchMedia("(min-width: 1024px)").matches) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() =>
        document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }),
      );
    }
  };
  const heading = "text-sm font-bold uppercase tracking-[0.04em]";

  return (
    <main className="mx-auto w-full max-w-[1440px] px-5 pt-28 pb-24 md:px-10 lg:px-16">
      <h1
        className="font-bold leading-[1.02] tracking-tight"
        style={{ color: "var(--color-primary)", fontSize: "clamp(44px, 5.2vw, 72px)" }}
      >
        <span style={{ color: "var(--color-brand)" }}>{entries.length}</span>
        {t("titleRest")}
      </h1>
      <p className="mt-4 max-w-[780px] text-xl leading-normal md:text-[22px]" style={{ color: "var(--color-text-secondary)" }}>
        {t("lede")}
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-4">
        <label
          className="flex min-h-11 w-full items-center gap-2.5 rounded-full px-[18px] focus-within:[box-shadow:0_0_0_2px_var(--color-accent-green)] sm:w-auto sm:flex-[0_1_380px]"
          style={{ backgroundColor: "var(--color-surface)", color: "var(--color-text-muted)" }}
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <span className="sr-only">{t("searchLabel")}</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("search")}
            className="min-w-0 flex-1 border-0 bg-transparent text-base"
            style={{ color: "var(--color-text-primary)", outline: "none" }}
          />
        </label>
        <div
          role="group"
          aria-label={t("category")}
          className="inline-flex flex-wrap rounded-[22px] border p-[3px] sm:rounded-full"
          style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-background)" }}
        >
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={c === cat}
              onClick={() => setCat(c)}
              className="min-h-9 rounded-full px-3.5 text-[15px] font-semibold"
              style={
                c === cat
                  ? { backgroundColor: "var(--color-surface)", color: "var(--color-primary)", boxShadow: "0 0 0 1px var(--color-border-bright)" }
                  : { color: "var(--color-text-muted)" }
              }
            >
              {t(`cats.${c}`)} {count(c)}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <nav aria-label={t("terms")} className="rounded-2xl px-7 pt-3 pb-6 lg:col-span-6" style={{ backgroundColor: "var(--color-surface)" }}>
          {groups.map((g) => (
            <div key={g.letter} className="flex gap-[18px] pt-3.5">
              <span aria-hidden="true" className="w-7 flex-none text-[22px] leading-9 font-bold" style={{ color: "var(--color-primary)" }}>
                {g.letter}
              </span>
              <ul className="flex flex-1 flex-wrap gap-1.5">
                {g.items.map((e) => {
                  const on = e.id === sel?.id;
                  return (
                    <li key={e.id}>
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => select(e.id)}
                        className="min-h-9 rounded-full px-3.5 text-base font-semibold"
                        style={
                          on
                            ? { backgroundColor: "var(--color-primary)", color: "var(--color-on-primary)" }
                            : { backgroundColor: "var(--color-background)", color: "var(--color-text-primary)" }
                        }
                      >
                        {e.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          {list.length === 0 && (
            <p className="mt-4 text-base" style={{ color: "var(--color-text-muted)" }}>
              {t("empty", { query: query.trim() })}
            </p>
          )}
        </nav>

        {sel && (
          <article
            id={sel.id}
            aria-live="polite"
            className="scroll-mt-20 rounded-2xl px-7 py-8 md:px-10 md:py-9 lg:sticky lg:top-24 lg:col-span-6"
            style={{ backgroundColor: "var(--color-surface)" }}
          >
            <span
              className="rounded-full px-2.5 py-0.5 text-[13px] font-semibold"
              style={{ backgroundColor: "var(--color-surface-hover)", color: "var(--color-primary)" }}
            >
              {t(`cats.${sel.category}`)}
            </span>
            <h2 className="mt-3.5 text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl" style={{ color: "var(--color-primary)" }}>
              {sel.label}
            </h2>
            <div className="mt-7">
              <h3 className={heading} style={{ color: "var(--color-text-muted)" }}>{t("definition")}</h3>
              <p className="mt-2 text-xl leading-[1.55] md:text-[21px]" style={{ color: "var(--color-text-primary)" }}>{sel.definition}</p>
            </div>
            <div className="mt-6 rounded-xl px-6 py-5" style={{ backgroundColor: "var(--color-surface-hover)" }}>
              <h3 className={heading} style={{ color: "var(--color-primary)" }}>{t("analogy")}</h3>
              <p className="mt-2 text-lg leading-[1.55]" style={{ color: "var(--color-text-primary)" }}>{sel.analogy}</p>
            </div>
            <div className="mt-3 rounded-xl px-6 py-5" style={{ backgroundColor: "var(--color-warning-bg)" }}>
              <h3 className={heading} style={{ color: "var(--color-text-secondary)" }}>{t("pitfall")}</h3>
              <p className="mt-2 text-lg leading-[1.55]" style={{ color: "var(--color-text-primary)" }}>{sel.pitfall}</p>
            </div>
            <p className="mt-6 text-[15px]" style={{ color: "var(--color-text-muted)" }}>
              <a href={`#${sel.id}`} className="font-semibold underline" style={{ color: "var(--color-accent-green)" }}>
                {t("link")}
              </a>{" "}
              · biofor.dev/{locale}/glossary#{sel.id}
            </p>
          </article>
        )}
      </div>
    </main>
  );
}
