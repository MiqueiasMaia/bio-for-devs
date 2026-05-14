import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { ThemeProvider } from "@/lib/theme";
import { openGraphLocale } from "@/lib/seo";
import LangSetter from "@/components/layout/LangSetter";

const DESCRIPTIONS: Record<string, string> = {
  en: "A complete guide to molecular and cell biology for software developers — with computational analogies and real code examples throughout.",
  pt: "Um guia completo de biologia molecular e celular para desenvolvedores de software — com analogias computacionais e exemplos de código reais em todo o texto.",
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
  const description = DESCRIPTIONS[locale] ?? DESCRIPTIONS.en;

  return {
    description,
    openGraph: {
      description,
      locale: openGraphLocale(locale),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "pt")) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <ThemeProvider>
        <LangSetter locale={locale} />
        {children}
      </ThemeProvider>
    </NextIntlClientProvider>
  );
}
