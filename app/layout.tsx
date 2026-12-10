import type { Metadata } from "next";
import { Source_Sans_3, Source_Code_Pro, Stack_Sans_Text } from "next/font/google";
import { BASE_URL } from "@/lib/seo";
import "./globals.css";

// Biofor visual language: Source Sans 3 for text and headings, Source Code Pro
// for code only, and Stack Sans Text for the "Bio for Devs" wordmark alone.
const sourceSans = Source_Sans_3({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
});

const sourceCode = Source_Code_Pro({
  variable: "--font-code",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const stackSansText = Stack_Sans_Text({
  variable: "--font-wordmark-face",
  subsets: ["latin"],
  weight: ["700"],
});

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
    "Miqueias Maia",
    "Manoel Miqueias Maia",
    "M.M. Maia",
    "Miqueias Maia bioinformatics",
    "Miqueias Maia fiocruz ceará",
    "Fiocruz Ceará",
  ],
  authors: [
    { name: "Miqueias Maia", url: BASE_URL },
    { name: "Manoel Miqueias Maia" },
  ],
  creator: "Manoel Miqueias Maia",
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      suppressHydrationWarning
      className={`${sourceSans.variable} ${sourceCode.variable} ${stackSansText.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": `${BASE_URL}/#author`,
                  name: "Miqueias Maia",
                  alternateName: [
                    "Manoel Miqueias Maia",
                    "M.M. Maia",
                    "M.M. MAIA",
                    "MM Maia",
                    "Maia, M.M.",
                    "MAIA, M.M.",
                    "Maia, Miqueias",
                    "MAIA, Miqueias",
                    "Maia, Manoel Miqueias",
                    "MAIA, Manoel Miqueias",
                    "Maia MM",
                  ],
                  url: BASE_URL,
                  jobTitle: "Software Engineer",
                  knowsAbout: [
                    "Bioinformatics",
                    "Computational Biology",
                    "Molecular Biology",
                    "Software Engineering",
                    "Machine Learning in Biology",
                  ],
                  sameAs: [
                    "https://scholar.google.com/citations?user=Nk5txOoAAAAJ&hl=en",
                    "https://orcid.org/0000-0001-6712-0769",
                    "https://www.researchgate.net/profile/Manoel-Maia-2",
                    "http://lattes.cnpq.br/3930766444584126",
                    "https://github.com/MiqueiasMaia",
                    "https://www.linkedin.com/in/miqueias-maia",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": `${BASE_URL}/#website`,
                  name: "Bio for Devs",
                  url: BASE_URL,
                  description:
                    "A complete guide to molecular and cell biology for software developers — with computational analogies and real code examples throughout.",
                  author: { "@id": `${BASE_URL}/#author` },
                  inLanguage: ["en", "pt-BR"],
                  potentialAction: {
                    "@type": "SearchAction",
                    target: {
                      "@type": "EntryPoint",
                      urlTemplate: `${BASE_URL}/en/chapters`,
                    },
                    "query-input": "required name=search_term_string",
                  },
                },
              ],
            }),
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
