"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

interface Alignment {
  query: string;
  marks: string;
  subject: string;
  mismatches: number;
  page: string;
}

/**
 * Global alignment (Needleman–Wunsch, unit costs) of two strings, returned as
 * three equal-length rows: query, match line and subject. "|" marks a match,
 * "x" a substitution and "-" a gap.
 */
function align(a: string, b: string): { q: string; m: string; s: string; mismatches: number } {
  const n = a.length;
  const k = b.length;
  const d: number[][] = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: k + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= k; j++)
      d[i]![j] = Math.min(d[i - 1]![j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1), d[i - 1]![j]! + 1, d[i]![j - 1]! + 1);
  let q = "", m = "", s = "";
  let i = n, j = k;
  // Walking back from the end, prefer a gap when it is just as good, so gaps
  // land at the end of a word ("dogma-") rather than inside it ("dogm-a").
  while (i > 0 || j > 0) {
    if (i > 0 && d[i]![j] === d[i - 1]![j]! + 1) {
      q = a[i - 1] + q; s = "-" + s; m = "x" + m; i--;
    } else if (j > 0 && d[i]![j] === d[i]![j - 1]! + 1) {
      q = "-" + q; s = b[j - 1] + s; m = "x" + m; j--;
    } else {
      q = a[i - 1] + q; s = b[j - 1] + s; m = (a[i - 1] === b[j - 1] ? "|" : "x") + m; i--; j--;
    }
  }
  return { q, m, s, mismatches: d[n]![k]! };
}

/** Aligns the address the reader asked for against this site's pages. */
export default function ClosestHit({ pages, titles }: { pages: string[]; titles: Record<string, string> }) {
  const t = useTranslations("notFound");
  const locale = useLocale();
  const [hit, setHit] = useState<Alignment | null>(null);
  const figRef = useRef<HTMLElement>(null);

  // Reveal the alignment column by column, like a search running, then the verdict.
  useEffect(() => {
    const fig = figRef.current;
    if (!fig || !hit || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cols = fig.querySelectorAll<HTMLElement>("[data-col]");
    const tl = gsap.timeline();
    tl.from(cols, { opacity: 0, duration: 0.08, stagger: (_i: number, el: HTMLElement) => Number(el.dataset.col) * 0.035 })
      .from(fig.querySelector("[data-caption]"), { opacity: 0, y: 6, duration: 0.35 }, "+=0.1");
    return () => {
      tl.kill();
    };
  }, [hit]);

  useEffect(() => {
    const path = decodeURIComponent(window.location.pathname).replace(/\/+$/, "") || "/";
    const prefix = `/${locale}`;
    // Rank by the share of the alignment that differs, so short addresses
    // don't win just for being short.
    let best: Alignment | null = null;
    let bestScore = Infinity;
    const query = path.slice(0, 80);
    for (const p of pages) {
      const full = p === "/" ? prefix : prefix + p;
      const r = align(query, full);
      const score = r.mismatches / Math.max(query.length, full.length);
      if (score < bestScore) {
        bestScore = score;
        best = { query: r.q, marks: r.m, subject: r.s, mismatches: r.mismatches, page: p };
      }
    }
    // The pathname is only known in the browser, so the figure fills in after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHit(best);
  }, [locale, pages]);

  if (!hit) return null;
  const label = titles[hit.page] ?? `biofor.dev/${locale}${hit.page === "/" ? "" : hit.page}`;
  const row = (s: string, marks: boolean) =>
    s.split("").map((ch, i) =>
      hit.marks[i] === "x" ? (
        <span key={i} data-col={i} className="font-bold" style={{ color: "var(--color-brand)" }}>{marks ? "x" : ch}</span>
      ) : (
        <span key={i} data-col={i}>{ch}</span>
      ),
    );

  return (
    <figure ref={figRef} aria-label={t("figure")} className="rounded-2xl px-8 py-7" style={{ backgroundColor: "var(--color-surface)" }}>
      <pre className="overflow-x-auto text-[15px] leading-[1.7] md:text-[17px]" style={{ fontFamily: "var(--font-mono)", color: "var(--color-text-muted)" }}>
        {"Query  "}<span style={{ color: "var(--color-text-primary)" }}>{row(hit.query, false)}</span>{"\n"}
        {"       "}<span style={{ color: "var(--color-text-secondary)" }}>{row(hit.marks, true)}</span>{"\n"}
        {"Sbjct  "}<span style={{ color: "var(--color-text-primary)" }}>{row(hit.subject, false)}</span>
      </pre>
      <figcaption data-caption className="mt-4 pt-3.5 text-[15px]" style={{ color: "var(--color-text-muted)", boxShadow: "inset 0 1px 0 var(--color-surface-hover)" }}>
        {t("closest")}{" "}
        <Link href={hit.page} className="font-semibold underline" style={{ color: "var(--color-accent-green)" }}>{label}</Link>
        {" · "}
        {t("mismatches", { count: hit.mismatches })}
      </figcaption>
    </figure>
  );
}
