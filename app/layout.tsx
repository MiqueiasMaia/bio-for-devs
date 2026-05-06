import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const BASE_URL = "https://www.biofor.dev";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Bio for Devs",
    template: "%s | Bio for Devs",
  },
  description:
    "A complete guide to molecular and cell biology for software developers — with computational analogies and real code examples throughout.",
  keywords: [
    "bioinformatics",
    "computational biology",
    "molecular biology",
    "biology for developers",
    "bioinformatics tutorial",
    "RNA-seq",
    "Python bioinformatics",
    "computational neuroscience",
    "machine learning biology",
  ],
  authors: [{ name: "Miqueias Maia", url: BASE_URL }],
  creator: "Miqueias Maia",
  openGraph: {
    type: "website",
    siteName: "Bio for Devs",
    title: "Bio for Devs",
    description:
      "Biology for people who think in code. From cell basics to ML in biology — with computational analogies throughout.",
    url: BASE_URL,
    locale: "en_US",
    alternateLocale: ["pt_BR"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bio for Devs",
    description:
      "Biology for people who think in code. From cell basics to ML in biology — with computational analogies throughout.",
    creator: "@miqueiasmaia",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: BASE_URL,
    languages: {
      en: `${BASE_URL}/en`,
      pt: `${BASE_URL}/pt`,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.add('light')}catch(e){}`,
          }}
        />
      </head>
      <body
        className="antialiased min-h-screen"
        style={{
          backgroundColor: "var(--color-background)",
          color: "var(--color-text-primary)",
          fontFamily: "var(--font-body)",
        }}
      >
        {children}
      </body>
    </html>
  );
}
