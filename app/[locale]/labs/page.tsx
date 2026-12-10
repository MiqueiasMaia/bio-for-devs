import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CURRICULUM } from "@/lib/chapters";
import { loadChapter } from "@/lib/mdx";
import {
  localizedAlternates,
  localizedUrl,
  openGraphLocale,
} from "@/lib/seo";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "pt" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("labs");
  const title = t("heading");
  const description = t("description");

  return {
    title,
    description,
    alternates: localizedAlternates(locale, "/labs"),
    openGraph: {
      title,
      description,
      url: localizedUrl(locale, "/labs"),
      locale: openGraphLocale(locale),
    },
  };
}

export default async function LabsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("labs");
  const tc = await getTranslations("chapters");
  const isEn = locale === "en";

  // Only chapters whose content really carries a lab; the count comes from
  // the chapter itself, so the page can't drift from what readers will find.
  const labParts = (
    await Promise.all(
      CURRICULUM.map(async (part) => {
        const chapters = (
          await Promise.all(
            part.chapters
              .filter((c) => c.hasLab)
              .map(async (c) => {
                const data = await loadChapter(c.slug, locale);
                const labs = (data?.content.match(/<Lab\b/g) ?? []).length;
                return { ...c, labs };
              }),
          )
        ).filter((c) => c.labs > 0);
        return { ...part, chapters, labs: chapters.reduce((a, c) => a + c.labs, 0) };
      }),
    )
  ).filter((part) => part.chapters.length > 0);

  const totalLabs = labParts.reduce((acc, p) => acc + p.labs, 0);
  const totalChapters = labParts.reduce((acc, p) => acc + p.chapters.length, 0);

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-[1440px] px-5 pt-28 pb-28 md:px-10 lg:px-16">
        <h1
          className="font-bold leading-[1.02] tracking-tight"
          style={{ color: "var(--color-primary)", fontSize: "clamp(44px, 5.2vw, 72px)" }}
        >
          {t("titleA")} <span style={{ color: "var(--color-brand)" }}>{t("titleB")}</span>
        </h1>
        <p
          className="mt-5 max-w-[820px] text-xl leading-snug md:text-2xl"
          style={{ color: "var(--color-text-secondary)" }}
        >
          {t("lede")}
        </p>
        <p className="mt-4 text-[15px]" style={{ color: "var(--color-text-muted)" }}>
          {t("meta", { labs: totalLabs, chapters: totalChapters })}
        </p>

        {labParts.map((part) => {
          const partNo = String(part.number).padStart(2, "0");
          const id = `labs-part-${partNo}`;
          return (
            <section key={part.number} aria-labelledby={id} className="mt-16">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h2 id={id} className="text-[26px] font-bold leading-tight md:text-[30px]" style={{ color: "var(--color-primary)" }}>
                  {t("part")} {partNo} · {tc(`parts.${part.number}`)}
                </h2>
                <span className="text-base" style={{ color: "var(--color-text-muted)" }}>
                  {part.chapters.length > 1
                    ? t("groupMeta", { labs: part.labs, chapters: part.chapters.length })
                    : t("groupMetaOne", { labs: part.labs })}
                </span>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {part.chapters.map((chapter) => (
                  <Link
                    key={chapter.slug}
                    href={`/chapters/${chapter.slug}`}
                    className="flex flex-col gap-3 rounded-2xl p-6 transition-shadow hover:[box-shadow:0_0_0_2px_var(--color-accent-green)]"
                    style={{ backgroundColor: "var(--color-surface)" }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-4xl font-bold leading-none tracking-tight" style={{ color: "var(--color-brand)" }}>
                        {chapter.number}
                      </span>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[13px] font-semibold"
                        style={{ backgroundColor: "var(--color-surface-hover)", color: "var(--color-primary)" }}
                      >
                        {chapter.labs > 1 ? t("labsN", { count: chapter.labs }) : t("lab")}
                      </span>
                    </div>
                    <h3 className="text-[21px] font-bold leading-tight" style={{ color: "var(--color-primary)" }}>
                      {isEn ? chapter.titleEn : chapter.titlePt}
                    </h3>
                    <p className="text-base leading-normal" style={{ color: "var(--color-text-secondary)" }}>
                      {t(`summaries.${chapter.slug}`)}
                    </p>
                    <span className="mt-auto pt-2 text-[15px] font-semibold" style={{ color: "var(--color-accent-green)" }}>
                      {t("openIn", { number: chapter.number })} →
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </main>
      <Footer />
    </>
  );
}
