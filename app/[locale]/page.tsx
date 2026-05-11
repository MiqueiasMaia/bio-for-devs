import { setRequestLocale } from "next-intl/server";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import WhatIsThis from "@/components/sections/WhatIsThis";
import ChapterList from "@/components/sections/ChapterList";
import Audience from "@/components/sections/Audience";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "pt" }];
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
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
