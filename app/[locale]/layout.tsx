import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { ThemeProvider } from "@/lib/theme";
import LangSetter from "@/components/layout/LangSetter";

export const metadata: Metadata = {
  title: {
    default: "Bio for Devs",
    template: "%s | Bio for Devs",
  },
  description:
    "Biology for people who think in code. A complete guide to molecular and cell biology for software developers entering bioinformatics and computational biology.",
  openGraph: {
    type: "website",
    siteName: "Bio for Devs",
  },
};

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
