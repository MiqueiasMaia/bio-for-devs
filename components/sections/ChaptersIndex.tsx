"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CURRICULUM } from "@/lib/chapters";
import { PATHS } from "@/components/sections/Curriculum";

const pad = (n: number) => String(n).padStart(2, "0");
const CORE_PARTS = 4; // parts 0–3

function Badge({ kind, children }: { kind: "core" | "soft"; children: React.ReactNode }) {
  return (
    <span
      className="rounded-full px-2.5 py-0.5 text-[13px] font-semibold"
      style={
        kind === "core"
          ? { backgroundColor: "var(--color-primary)", color: "var(--color-on-primary)" }
          : { backgroundColor: "var(--color-surface-hover)", color: "var(--color-primary)" }
      }
    >
      {children}
    </span>
  );
}

/**
 * The full table of contents: every part as a card with its chapters, a
 * search box that filters chapter titles, and the same reading paths as the
 * home page, which light up the parts of the chosen profile.
 */
export default function ChaptersIndex() {
  const t = useTranslations("chapters");
  const th = useTranslations("home");
  const locale = useLocale();
  const [path, setPath] = useState(0);
  const [query, setQuery] = useState("");
  const on = PATHS[path].parts as readonly number[] | null;
  const q = query.trim().toLocaleLowerCase();
  const title = (c: (typeof CURRICULUM)[number]["chapters"][number]) => (locale === "pt" ? c.titlePt : c.titleEn);

  const totalChapters = CURRICULUM.reduce((a, p) => a + p.chapters.length, 0);
  const parts = CURRICULUM.map((p) => ({
    p,
    rows: p.chapters.filter((c) => !q || title(c).toLocaleLowerCase().includes(q) || c.number.startsWith(q)),
    minutes: p.chapters.reduce((a, c) => a + c.estimatedMinutes, 0),
  }));
  const shown = parts.reduce((a, x) => a + x.rows.length, 0);

  return (
    <main className="mx-auto w-full max-w-[1440px] px-5 pt-28 pb-24 md:px-10 lg:px-16">
      <h1
        className="font-bold leading-[1.02] tracking-tight"
        style={{ color: "var(--color-primary)", fontSize: "clamp(44px, 5.2vw, 72px)" }}
      >
        <span style={{ color: "var(--color-brand)" }}>{totalChapters}</span>
        {t("indexTitleRest", { parts: CURRICULUM.length })}
      </h1>
      <p className="mt-4 max-w-[760px] text-xl leading-normal md:text-[22px]" style={{ color: "var(--color-text-secondary)" }}>
        {t("indexLede")}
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
          <span className="sr-only">{t("search")}</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("search")}
            className="min-w-0 flex-1 border-0 bg-transparent text-base"
            style={{ color: "var(--color-text-primary)", outline: "none" }}
          />
        </label>
        <span className="text-[15px] font-semibold" style={{ color: "var(--color-text-muted)" }}>{th("showPath")}</span>
        <div
          role="group"
          aria-label={th("showPath")}
          className="inline-flex flex-wrap rounded-[22px] border p-[3px] sm:rounded-full"
          style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-background)" }}
        >
          {PATHS.map((p, i) => (
            <button
              key={p.key}
              type="button"
              aria-pressed={i === path}
              onClick={() => setPath(i)}
              className="min-h-9 rounded-full px-4 text-[15px] font-semibold"
              style={
                i === path
                  ? { backgroundColor: "var(--color-surface)", color: "var(--color-primary)", boxShadow: "0 0 0 1px var(--color-border-bright)" }
                  : { color: "var(--color-text-muted)" }
              }
            >
              {th(p.key)}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-7 gap-y-2 text-sm font-semibold" style={{ color: "var(--color-text-muted)" }}>
        <span className="inline-flex items-center gap-2"><Badge kind="core">{th("core")}</Badge>{th("coreLegend")}</span>
        <span className="inline-flex items-center gap-2"><Badge kind="soft">{th("module")}</Badge>{th("moduleLegend")}</span>
        <span className="inline-flex items-center gap-2"><Badge kind="soft">Lab</Badge>{t("labLegend")}</span>
      </div>

      <div className="mt-7 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        {parts.map(({ p, rows, minutes }) => {
          const lit = !!on && on.includes(p.number);
          const dim = !!on && !lit;
          if (q && rows.length === 0) return null;
          return (
            <section
              key={p.number}
              aria-label={`${t("part")} ${pad(p.number)}`}
              className="rounded-2xl transition-opacity"
              style={{
                backgroundColor: "var(--color-surface)",
                boxShadow: lit ? "0 0 0 2px var(--color-accent-green)" : undefined,
                opacity: dim ? 0.4 : 1,
              }}
            >
              <div className="flex items-baseline gap-3.5 px-6 pt-[22px] pb-3.5">
                <span
                  className="text-[32px] leading-none font-bold tracking-tight"
                  style={{ color: lit ? "var(--color-brand)" : "var(--color-primary)" }}
                >
                  {pad(p.number)}
                </span>
                <h2 className="flex-1 text-[22px] leading-tight font-bold" style={{ color: "var(--color-text-primary)" }}>
                  {t(`parts.${p.number}`)}
                </h2>
                <Badge kind={p.number < CORE_PARTS ? "core" : "soft"}>{p.number < CORE_PARTS ? th("core") : th("module")}</Badge>
              </div>
              <p className="px-6 pb-2.5 text-sm" style={{ color: "var(--color-text-muted)" }}>
                {t("partMeta", { count: p.chapters.length, minutes })}
              </p>
              <ol className="px-3 pb-3">
                {rows.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/chapters/${c.slug}`}
                      className="flex min-h-[46px] items-center gap-3.5 rounded-xl px-3 transition-colors hover:bg-[var(--color-surface-hover)]"
                      style={{ color: "var(--color-text-primary)", boxShadow: "inset 0 1px 0 var(--color-background)" }}
                    >
                      <span className="w-[34px] flex-none text-[15px] font-bold" style={{ color: "var(--color-text-muted)" }}>{c.number}</span>
                      <span className="min-w-0 flex-1 text-[17px] font-semibold">{title(c)}</span>
                      {c.hasLab && <Badge kind="soft">Lab</Badge>}
                      <span className="w-[52px] flex-none text-right text-[15px]" style={{ color: "var(--color-text-muted)" }}>
                        {c.estimatedMinutes} {t("min")}
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
      <p className="mt-5 min-h-6 text-base" style={{ color: "var(--color-text-muted)" }} aria-live="polite">
        {q && shown === 0 ? t("empty", { query: query.trim() }) : ""}
      </p>
    </main>
  );
}
