import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  BASE_URL,
  localizedAlternates,
  localizedUrl,
  openGraphLocale,
} from "@/lib/seo";

const TITLES: Record<string, string> = {
  en: "About Manoel Miqueias Maia",
  pt: "Sobre Manoel Miqueias Maia",
};

const DESCRIPTIONS: Record<string, string> = {
  en: "About Manoel Miqueias Maia — PhD candidate at Fiocruz Ceará, professor, and developer. Creator of Bio for Devs, a biology guide for software developers.",
  pt: "Sobre Manoel Miqueias Maia — doutorando na Fiocruz Ceará, professor e desenvolvedor. Criador do Bio for Devs, um guia de biologia para desenvolvedores.",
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
  const title = TITLES[locale] ?? TITLES.en;
  const description = DESCRIPTIONS[locale] ?? DESCRIPTIONS.en;

  return {
    title,
    description,
    keywords: [
      "Manoel Miqueias Maia",
      "Miqueias Maia",
      "M.M. Maia",
      "Fiocruz Ceará",
      "bioinformatics",
      "computational biology",
      "bio for devs",
    ],
    alternates: localizedAlternates(locale, "/about"),
    openGraph: {
      type: "profile",
      title,
      description,
      url: localizedUrl(locale, "/about"),
      locale: openGraphLocale(locale),
      firstName: "Manoel Miqueias",
      lastName: "Maia",
      username: "miqueiasmaia",
    },
  };
}

const EMAILS = [
  "miqueiasmaia7@gmail.com",
  "manoel.maia@fiocruz.br",
  "miqueiasmaia@unifor.br",
];

const GITHUB_URL = "https://github.com/MiqueiasMaia";
const LINKEDIN_URL = "https://www.linkedin.com/in/miqueias-maia";
const SCHOLAR_URL = "https://scholar.google.com/citations?user=Nk5txOoAAAAJ&hl=en";
const ORCID_URL = "https://orcid.org/0000-0001-6712-0769";
const RESEARCHGATE_URL = "https://www.researchgate.net/profile/Manoel-Maia-2";
const LATTES_URL = "http://lattes.cnpq.br/3930766444584126";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");

  const pageUrl = localizedUrl(locale, "/about");
  const title = TITLES[locale] ?? TITLES.en;
  const description = DESCRIPTIONS[locale] ?? DESCRIPTIONS.en;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: title,
    description,
    inLanguage: locale === "pt" ? "pt-BR" : "en",
    isPartOf: { "@id": `${BASE_URL}/#website` },
    mainEntity: { "@id": `${BASE_URL}/#author` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <div className="mx-auto max-w-6xl px-4 pt-32 pb-24 md:px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_300px]">
          {/* Main content */}
          <main className="flex flex-col gap-12">
            {/* Header */}
            <header className="flex flex-col gap-3 border-b pb-10" style={{ borderColor: "var(--color-border)" }}>
              <span
                className="font-brand text-xs uppercase tracking-widest"
                style={{ color: "var(--color-accent-green)" }}
              >
                {"// "}
                {t("heading")}
              </span>
              <h1
                className="font-brand text-4xl font-bold tracking-tight"
                style={{ color: "var(--color-text-primary)" }}
              >
                {t("name")}
              </h1>
              <p className="font-brand text-sm" style={{ color: "var(--color-text-muted)" }}>
                {t("role")}
              </p>
            </header>

            {/* Background */}
            <section className="flex flex-col gap-4">
              <span
                className="font-brand text-xs uppercase tracking-widest"
                style={{ color: "var(--color-accent-green)" }}
              >
                {t("bioHeading")}
              </span>
              <p
                className="text-base leading-relaxed max-w-[68ch]"
                style={{ color: "var(--color-text-secondary)" }}
              >
                {t("bio")}
              </p>
            </section>

            {/* Why this site */}
            <section className="flex flex-col gap-4">
              <span
                className="font-brand text-xs uppercase tracking-widest"
                style={{ color: "var(--color-accent-green)" }}
              >
                {t("whyHeading")}
              </span>
              <p
                className="text-base leading-relaxed max-w-[68ch]"
                style={{ color: "var(--color-text-secondary)" }}
              >
                {t("why")}
              </p>
            </section>

            {/* Bibliographic reference */}
            <section className="flex flex-col gap-4">
              <span
                className="font-brand text-xs uppercase tracking-widest"
                style={{ color: "var(--color-accent-green)" }}
              >
                {t("referenceHeading")}
              </span>
              <p
                className="text-sm leading-relaxed max-w-[68ch]"
                style={{ color: "var(--color-text-secondary)" }}
              >
                {t("reference")}
              </p>
            </section>

            {/* Built with */}
            <section className="flex flex-col gap-4">
              <span
                className="font-brand text-xs uppercase tracking-widest"
                style={{ color: "var(--color-accent-green)" }}
              >
                {t("stackHeading")}
              </span>
              <p
                className="font-brand text-sm"
                style={{ color: "var(--color-text-muted)" }}
              >
                {t("stack")}
              </p>
            </section>
          </main>

          {/* Sidebar: contact */}
          <aside className="flex flex-col gap-8 lg:pt-1">
            <div
              className="border p-6 flex flex-col gap-6"
              style={{ borderColor: "var(--color-border)" }}
            >
              <span
                className="font-brand text-xs uppercase tracking-widest"
                style={{ color: "var(--color-accent-green)" }}
              >
                {t("contactHeading")}
              </span>

              {/* Social links */}
              <div className="flex flex-col gap-3">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 font-brand text-sm transition-opacity hover:opacity-80"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  <GithubIcon />
                  {t("github")}
                  <span className="ml-auto font-brand text-xs" style={{ color: "var(--color-text-muted)" }}>↗</span>
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 font-brand text-sm transition-opacity hover:opacity-80"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  <LinkedinIcon />
                  {t("linkedin")}
                  <span className="ml-auto font-brand text-xs" style={{ color: "var(--color-text-muted)" }}>↗</span>
                </a>
              </div>

              {/* Divider */}
              <div className="h-px" style={{ backgroundColor: "var(--color-border)" }} />

              {/* Academic profiles */}
              <div className="flex flex-col gap-1">
                <span
                  className="font-brand text-[10px] uppercase tracking-widest mb-2"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  academic
                </span>
                {[
                  { href: SCHOLAR_URL, icon: <ScholarIcon />, label: "Google Scholar" },
                  { href: ORCID_URL, icon: <OrcidIcon />, label: "ORCID · 0000-0001-6712-0769" },
                  { href: RESEARCHGATE_URL, icon: <ResearchGateIcon />, label: "ResearchGate" },
                  { href: LATTES_URL, icon: <LattesIcon />, label: "Currículo Lattes" },
                ].map(({ href, icon, label }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="flex items-center gap-3 font-brand text-sm transition-opacity hover:opacity-80"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    {icon}
                    {label}
                    <span className="ml-auto font-brand text-xs" style={{ color: "var(--color-text-muted)" }}>↗</span>
                  </a>
                ))}
              </div>

              {/* Divider */}
              <div className="h-px" style={{ backgroundColor: "var(--color-border)" }} />

              {/* Emails */}
              <div className="flex flex-col gap-2">
                {EMAILS.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="font-brand text-xs break-all transition-opacity hover:opacity-80"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {email}
                  </a>
                ))}
              </div>
            </div>

            {/* Collaborations */}
            <div
              className="border p-6 flex flex-col gap-4"
              style={{ borderColor: "var(--color-accent-green)", backgroundColor: "var(--color-accent-green-dim)" }}
            >
              <span
                className="font-brand text-xs uppercase tracking-widest"
                style={{ color: "var(--color-accent-green)" }}
              >
                {t("collabHeading")}
              </span>
              <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                {t("collab")}
              </p>
            </div>
          </aside>
        </div>
      </div>
      <Footer />
    </>
  );
}

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function ScholarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
    </svg>
  );
}

function OrcidIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor">
      <path d="M128 0C57.3 0 0 57.3 0 128s57.3 128 128 128 128-57.3 128-128S198.7 0 128 0zm-19.7 194.3H88.4V95.6h19.9v98.7zm-10-112.2c-6.4 0-11.5-5.2-11.5-11.5 0-6.4 5.2-11.5 11.5-11.5 6.4 0 11.5 5.2 11.5 11.5 0 6.3-5.2 11.5-11.5 11.5zm91 112.2h-19.9v-48c0-11.4-.2-26.1-15.9-26.1-15.9 0-18.3 12.4-18.3 25.2v48.9H115.3V95.6h19.1v13.4h.3c2.7-5 9.1-10.3 18.7-10.3 20 0 23.7 13.2 23.7 30.3v65.3z" />
    </svg>
  );
}

function LattesIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 3h8v2H5v14h14v-6h2v8H3V3zm10 0h8v8h-2V6.414l-9.293 9.293-1.414-1.414L17.586 5H13V3z" />
    </svg>
  );
}

function ResearchGateIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.586 0c-.818 0-1.508.19-2.073.565-.563.377-.97.936-1.213 1.68a3.193 3.193 0 0 0-.112.437 8.365 8.365 0 0 0-.078.53 9 9 0 0 0-.05.727c-.01.282-.013.621-.013 1.016a31.121 31.123 0 0 0 .014 1.017 9 9 0 0 0 .05.727 7.946 7.946 0 0 0 .077.53h-.005a3.334 3.334 0 0 0 .113.438c.245.743.65 1.303 1.214 1.68.565.376 1.256.564 2.075.564.8 0 1.536-.213 2.105-.603.57-.39.94-.916 1.175-1.65.076-.235.135-.558.177-.93a10.9 10.9 0 0 0 .043-1.207v-.82c0-.095-.047-.142-.14-.142h-3.064c-.094 0-.14.047-.14.141v.956c0 .094.046.14.14.14h1.666c.056 0 .084.03.084.086 0 .36 0 .62-.036.865-.038.244-.1.447-.147.606-.108.385-.348.664-.638.876-.29.212-.738.35-1.227.35-.545 0-.901-.15-1.21-.353-.306-.203-.517-.454-.67-.915a3.136 3.136 0 0 1-.147-.762 17.366 17.367 0 0 1-.034-.656c-.01-.26-.014-.572-.014-.939a26.401 26.403 0 0 1 .014-.938 15.821 15.822 0 0 1 .035-.656 3.19 3.19 0 0 1 .148-.76 1.89 1.89 0 0 1 .742-1.01c.344-.244.593-.352 1.137-.352.508 0 .815.096 1.144.303.33.207.528.492.764.925.047.094.111.118.198.07l1.044-.43c.075-.048.09-.115.042-.199a3.549 3.549 0 0 0-.466-.742 3 3 0 0 0-.679-.607 3.313 3.313 0 0 0-.903-.41A4.068 4.068 0 0 0 19.586 0zM8.217 5.836c-1.69 0-3.036.086-4.297.086-1.146 0-2.291 0-3.007-.029v.831l1.088.2c.744.144 1.174.488 1.174 2.264v11.288c0 1.777-.43 2.12-1.174 2.263l-1.088.2v.832c.773-.029 2.12-.086 3.465-.086 1.29 0 2.951.057 3.667.086v-.831l-1.49-.2c-.773-.115-1.174-.487-1.174-2.264v-4.784c.688.057 1.29.057 2.206.057 1.748 3.123 3.41 5.472 4.355 6.56.86 1.032 2.177 1.691 3.839 1.691.487 0 1.003-.086 1.318-.23v-.744c-1.031 0-2.063-.716-2.808-1.518-1.26-1.376-2.95-3.582-4.355-6.074 2.32-.545 4.04-2.722 4.04-4.9 0-3.208-2.492-4.698-5.758-4.698zm-.515 1.29c2.406 0 3.839 1.26 3.839 3.552 0 2.263-1.547 3.782-4.097 3.782-.974 0-1.404-.03-2.063-.086v-7.19c.66-.059 1.547-.059 2.32-.059z" />
    </svg>
  );
}
