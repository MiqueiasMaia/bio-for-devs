import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CURRICULUM } from "@/lib/chapters";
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
  const isEn = locale === "en";

  const labParts = CURRICULUM.map((part) => ({
    ...part,
    chapters: part.chapters.filter((c) => c.hasLab),
  })).filter((part) => part.chapters.length > 0);

  const totalLabs = labParts.reduce((acc, p) => acc + p.chapters.length, 0);

  return (
    <>
      <Navbar />
      <div className="mx-auto max-w-4xl px-4 pt-32 pb-24 md:px-6">
        {/* Header */}
        <div className="mb-16">
          <p
            className="mb-3 font-brand text-xs uppercase tracking-widest"
            style={{ color: "var(--color-accent-green)" }}
          >
            {t("eyebrow")}
          </p>
          <h1
            className="mb-4 font-brand text-3xl font-bold tracking-tight md:text-4xl"
            style={{ color: "var(--color-text-primary)" }}
          >
            {t("heading")}
          </h1>
          <p
            className="max-w-xl text-base leading-relaxed"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {t("description")}
          </p>

          {/* Meta row */}
          <div
            className="mt-6 flex flex-wrap gap-6 border-t pt-6 font-brand text-xs uppercase tracking-widest"
            style={{
              borderColor: "var(--color-border)",
              color: "var(--color-text-muted)",
            }}
          >
            <span>
              <span style={{ color: "var(--color-accent-green)" }}>
                {totalLabs}
              </span>{" "}
              {t("labsCount")}
            </span>
            <span>{t("runtime")}</span>
            <span>{t("noInstall")}</span>
          </div>
        </div>

        {/* Lab list by part */}
        <div className="space-y-12">
          {labParts.map((part) => (
            <section key={part.number}>
              {/* Part header */}
              <div
                className="mb-6 flex items-center gap-4 border-b pb-3"
                style={{ borderColor: "var(--color-border)" }}
              >
                <span
                  className="font-brand text-xs uppercase tracking-widest"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {t("part")} {part.number}
                </span>
              </div>

              {/* Chapter cards */}
              <div className="space-y-4">
                {part.chapters.map((chapter) => (
                  <Link
                    key={chapter.slug}
                    href={`/chapters/${chapter.slug}`}
                    className="group flex items-start justify-between border p-5 transition-colors"
                    style={{
                      borderColor: "var(--color-border)",
                      backgroundColor: "transparent",
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className="mt-0.5 shrink-0 font-brand text-xs"
                        style={{ color: "var(--color-text-muted)" }}
                      >
                        {chapter.number}
                      </span>
                      <div>
                        <p
                          className="font-brand text-sm font-medium transition-colors group-hover:opacity-80"
                          style={{ color: "var(--color-text-primary)" }}
                        >
                          {isEn ? chapter.titleEn : chapter.titlePt}
                        </p>
                        <p
                          className="mt-1 font-brand text-xs uppercase tracking-widest"
                          style={{ color: "var(--color-accent-green)" }}
                        >
                          {t("labAvailable")}
                        </p>
                      </div>
                    </div>

                    <span
                      className="mt-0.5 shrink-0 font-brand text-xs uppercase tracking-widest transition-opacity group-hover:opacity-100"
                      style={{ color: "var(--color-text-muted)", opacity: 0.4 }}
                    >
                      {t("open")} →
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
