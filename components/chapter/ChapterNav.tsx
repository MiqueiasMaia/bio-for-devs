import { Link } from "@/i18n/navigation";
import type { Chapter } from "@/lib/chapters";

interface Props {
  prev: Chapter | null;
  next: Chapter | null;
  locale: string;
  prevLabel: string;
  nextLabel: string;
}

/** Previous / next chapter cards. The last chapter points back to the index. */
export default function ChapterNav({ prev, next, locale, prevLabel, nextLabel }: Props) {
  const title = (c: Chapter) => (locale === "pt" ? c.titlePt : c.titleEn);
  const card = "flex flex-1 flex-col gap-1 rounded-2xl px-6 py-5 transition-shadow hover:[box-shadow:0_0_0_2px_var(--color-accent-green)]";
  const pt = locale === "pt";

  return (
    <nav aria-label={pt ? "Navegação entre capítulos" : "Chapter navigation"} className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2" style={{ clear: "both" }}>
      {prev ? (
        <Link href={`/chapters/${prev.slug}`} className={card} style={{ backgroundColor: "var(--color-surface)" }}>
          <span className="text-sm" style={{ color: "var(--color-text-muted)" }}>← {prevLabel} · {prev.number}</span>
          <span className="text-lg font-bold" style={{ color: "var(--color-primary)" }}>{title(prev)}</span>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link href={`/chapters/${next.slug}`} className={`${card} md:text-right`} style={{ backgroundColor: "var(--color-surface)", boxShadow: "inset 0 0 0 2px var(--color-primary)" }}>
          <span className="text-sm" style={{ color: "var(--color-text-muted)" }}>{nextLabel} · {next.number} →</span>
          <span className="text-lg font-bold" style={{ color: "var(--color-primary)" }}>{title(next)}</span>
        </Link>
      ) : (
        <Link href="/chapters" className={`${card} md:text-right`} style={{ backgroundColor: "var(--color-surface)", boxShadow: "inset 0 0 0 2px var(--color-primary)" }}>
          <span className="text-sm" style={{ color: "var(--color-text-muted)" }}>{pt ? "Você chegou ao fim" : "You reached the end"} →</span>
          <span className="text-lg font-bold" style={{ color: "var(--color-primary)" }}>{pt ? "Voltar para todos os capítulos" : "Back to all chapters"}</span>
        </Link>
      )}
    </nav>
  );
}
