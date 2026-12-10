import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChapterList from "@/components/sections/ChapterList";
import {
  localizedAlternates,
  localizedUrl,
  openGraphLocale,
} from "@/lib/seo";

const DESCRIPTIONS: Record<string, string> = {
  en: "Browse the full Bio for Devs curriculum, from cell biology and genetics to immunology, neuroscience, biostatistics, and machine learning.",
  pt: "Explore o curriculo completo do Bio for Devs, de biologia celular e genetica a imunologia, neurociencia, bioestatistica e machine learning.",
};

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
  const t = await getTranslations("chapters");
  const description = DESCRIPTIONS[locale] ?? DESCRIPTIONS.en;

  return {
    title: t("heading"),
    description,
    alternates: localizedAlternates(locale, "/chapters"),
    openGraph: {
      title: t("heading"),
      description,
      url: localizedUrl(locale, "/chapters"),
      locale: openGraphLocale(locale),
    },
  };
}

export default async function ChaptersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("chapters");

  return (
    <>
      <Navbar />
      <div className="pt-16">
        <div
          className="border-b py-12 px-4 md:px-6"
          style={{ borderColor: "var(--color-border)" }}
        >
          <div className="mx-auto max-w-6xl">
            <h1
              className="font-brand text-3xl font-bold"
              style={{ color: "var(--color-text-primary)" }}
            >
              {t("heading")}
            </h1>
          </div>
        </div>
        <ChapterList />
      </div>
      <Footer />
    </>
  );
}
