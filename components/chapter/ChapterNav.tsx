import { Link } from "@/i18n/navigation";
import type { Chapter } from "@/lib/chapters";

interface Props {
  prev: Chapter | null;
  next: Chapter | null;
  locale: string;
  prevLabel: string;
  nextLabel: string;
}

export default function ChapterNav({ prev, next, locale, prevLabel, nextLabel }: Props) {
  if (!prev && !next) return null;

  return (
    <nav
      className="mt-16 flex items-stretch justify-between gap-4 border-t pt-8"
      style={{ borderColor: "var(--color-border)" }}
    >
      {prev ? (
        <Link
          href={`/chapters/${prev.slug}`}
          className="flex flex-1 flex-col gap-1 border border-[var(--color-border)] hover:border-[var(--color-accent-green)] p-4 transition-colors duration-150"
        >
          <span
            className="font-brand text-xs uppercase tracking-widest"
            style={{ color: "var(--color-text-muted)" }}
          >
            ← {prevLabel}
          </span>
          <span
            className="font-brand text-sm font-bold"
            style={{ color: "var(--color-text-primary)" }}
          >
            {prev.number} — {locale === "pt" ? prev.titlePt : prev.titleEn}
          </span>
        </Link>
      ) : (
        <div className="flex-1" />
      )}

      {next ? (
        <Link
          href={`/chapters/${next.slug}`}
          className="flex flex-1 flex-col items-end gap-1 border border-[var(--color-border)] hover:border-[var(--color-accent-green)] p-4 text-right transition-colors duration-150"
        >
          <span
            className="font-brand text-xs uppercase tracking-widest"
            style={{ color: "var(--color-text-muted)" }}
          >
            {nextLabel} →
          </span>
          <span
            className="font-brand text-sm font-bold"
            style={{ color: "var(--color-text-primary)" }}
          >
            {next.number} — {locale === "pt" ? next.titlePt : next.titleEn}
          </span>
        </Link>
      ) : (
        <div className="flex-1" />
      )}
    </nav>
  );
}
