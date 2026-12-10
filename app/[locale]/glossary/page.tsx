import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GlossaryIndex from "@/components/sections/GlossaryIndex";
import { getLocalizedGlossaryEntries } from "@/lib/glossary";
import { localizedAlternates, localizedUrl, openGraphLocale } from "@/lib/seo";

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
  const t = await getTranslations("glossary");
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale, "/glossary"),
    openGraph: {
      title: t("metaTitle"),
      description: t("metaDescription"),
      url: localizedUrl(locale, "/glossary"),
      locale: openGraphLocale(locale),
    },
  };
}

/** Every glossary term, browsable by letter and category. */
export default async function GlossaryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const entries = [...getLocalizedGlossaryEntries(locale)].sort((a, b) =>
    a.label.localeCompare(b.label, locale === "pt" ? "pt-BR" : "en", { sensitivity: "base" }),
  );

  return (
    <>
      <Navbar />
      <GlossaryIndex entries={entries} locale={locale} />
      <Footer />
    </>
  );
}
