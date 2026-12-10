"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CURRICULUM } from "@/lib/chapters";

/** Two chapters shown on each part's card. */
const HIGHLIGHTS: Record<number, [string, string]> = {
  0: ["the-gap", "map-of-the-territory"],
  1: ["the-cell-is-a-machine", "ncbi-and-biological-databases"],
  2: ["dna-the-source-code", "rna-the-bytecode"],
  3: ["epigenetics", "gene-regulatory-networks"],
  4: ["signaling-cascades", "modeling-signaling-pathways"],
  5: ["the-adaptive-immune-system", "blast-with-viral-sequences"],
  6: ["evolution-as-optimization", "vcf-files-with-python"],
  7: ["brain-computer-interfaces", "eeg-analysis-with-mne-python"],
  8: ["deep-learning-in-biology", "full-rnaseq-pipeline-in-python"],
};

/** Suggested reading paths per profile (parts, in order). */
export const PATHS = [
  { key: "pathAll", parts: null },
  { key: "pathDev", parts: [0, 1, 2, 3] },
  { key: "pathData", parts: [0, 2, 6, 8] },
  { key: "pathMl", parts: [2, 7, 8] },
  { key: "pathRes", parts: [0, 6, 7, 8] },
] as const;

const pad = (n: number) => String(n).padStart(2, "0");

export default function Curriculum() {
  const t = useTranslations("home");
  const tp = useTranslations("chapters.parts");
  const locale = useLocale();
  const [path, setPath] = useState(0);
  const on = PATHS[path].parts as readonly number[] | null;

  const titleOf = (slug: string) => {
    for (const p of CURRICULUM) {
      const c = p.chapters.find((x) => x.slug === slug);
      if (c) return locale === "pt" ? c.titlePt : c.titleEn;
    }
    return slug;
  };

  return (
    <section aria-labelledby="curr-title" className="mx-auto max-w-[1440px] px-4 pt-24 pb-24 md:px-16">
      <h2
        id="curr-title"
        className="font-bold"
        style={{ fontSize: "clamp(34px, 4vw, 48px)", lineHeight: 1.05, letterSpacing: "-0.02em", color: "var(--color-primary)" }}
      >
        {t("currTitleA")}
        <span style={{ color: "var(--color-brand)" }}>{t("currTitleB")}</span>
      </h2>
      <p className="mt-3.5 text-[19px] leading-normal" style={{ color: "var(--color-text-secondary)" }}>{t("currLede")}</p>

      <div className="mt-9 flex flex-wrap items-center gap-4">
        <span className="text-[15px] font-semibold" style={{ color: "var(--color-text-muted)" }}>{t("showPath")}</span>
        <div
          role="group"
          aria-label={t("showPath")}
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
              {t(p.key)}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-3.5 min-h-7 text-base" style={{ color: "var(--color-text-secondary)" }} aria-live="polite">
        {on ? (
          <>
            {t("pathLead")}{" "}
            <span className="text-[19px] font-bold" style={{ color: "var(--color-brand-ink)" }}>{on.map(pad).join(" → ")}</span>
          </>
        ) : (
          t("pathHint")
        )}
      </p>

      <div className="mt-5 flex flex-wrap gap-7 text-sm font-semibold" style={{ color: "var(--color-text-muted)" }}>
        <span className="inline-flex items-center gap-2"><Badge core label={t("core")} /> {t("coreLegend")}</span>
        <span className="inline-flex items-center gap-2"><Badge label={t("module")} /> {t("moduleLegend")}</span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {CURRICULUM.map((part) => {
          const lit = on?.includes(part.number) ?? false;
          const dim = on !== null && !lit;
          const [a, b] = HIGHLIGHTS[part.number] ?? [];
          return (
            <Link
              key={part.number}
              href={`/chapters/${part.chapters[0].slug}`}
              aria-label={`${t("partAria")} ${pad(part.number)}: ${tp(String(part.number))}`}
              className="flex flex-col gap-3.5 rounded-2xl p-6 transition-[opacity,box-shadow] duration-200"
              style={{
                backgroundColor: "var(--color-surface)",
                opacity: dim ? 0.4 : 1,
                boxShadow: lit ? "0 0 0 2px var(--color-accent-green)" : "none",
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[40px] font-bold leading-none tracking-tight" style={{ color: lit ? "var(--color-brand)" : "var(--color-primary)" }}>
                  {pad(part.number)}
                </span>
                <Badge core={part.number <= 3} label={part.number <= 3 ? t("core") : t("module")} />
              </div>
              <h3 className="text-[21px] font-bold leading-tight" style={{ color: "var(--color-text-primary)" }}>
                {tp(String(part.number))}
              </h3>
              <ul className="flex flex-col gap-1.5 text-[15px] leading-snug" style={{ color: "var(--color-text-muted)" }}>
                {[a, b].filter(Boolean).map((slug) => (
                  <li key={slug}>
                    <span aria-hidden="true" style={{ color: "var(--color-brand)" }}>›</span> {titleOf(slug)}
                  </li>
                ))}
              </ul>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function Badge({ core = false, label }: { core?: boolean; label: string }) {
  return (
    <span
      className="rounded-full px-2.5 py-0.5 text-[13px] font-semibold"
      style={core ? { backgroundColor: "var(--color-primary)", color: "var(--color-on-primary)" } : { backgroundColor: "var(--color-surface-hover)", color: "var(--color-primary)" }}
    >
      {label}
    </span>
  );
}
