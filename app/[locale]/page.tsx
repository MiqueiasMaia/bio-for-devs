import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import WhatIsThis from "@/components/sections/WhatIsThis";
import ChapterList from "@/components/sections/ChapterList";
import Audience from "@/components/sections/Audience";
import { BASE_URL, localizedAlternates, localizedUrl } from "@/lib/seo";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "pt" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    alternates: localizedAlternates(locale),
    openGraph: {
      url: localizedUrl(locale),
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const pageUrl = localizedUrl(locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: "Bio for Devs",
    description:
      locale === "pt"
        ? "Um guia completo de biologia molecular e celular para desenvolvedores de software — com analogias computacionais e exemplos de código reais."
        : "A complete guide to molecular and cell biology for software developers — with computational analogies and real code examples throughout.",
    inLanguage: locale === "pt" ? "pt-BR" : "en",
    author: { "@id": `${BASE_URL}/#author` },
    isPartOf: { "@id": `${BASE_URL}/#website` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />

        {/* Divider */}
        <div
          className="mx-auto max-w-6xl px-4 md:px-6"
          style={{ borderTop: "1px solid var(--color-border)" }}
        />

        <WhatIsThis />

        <div
          className="mx-auto max-w-6xl px-4 md:px-6"
          style={{ borderTop: "1px solid var(--color-border)" }}
        />

        <ChapterList />

        <div
          className="mx-auto max-w-6xl px-4 md:px-6"
          style={{ borderTop: "1px solid var(--color-border)" }}
        />

        <Audience />
      </main>
      <Footer />
    </>
  );
}
