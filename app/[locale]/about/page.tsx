import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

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
  const t = await getTranslations("about");
  return {
    title: `${t("heading")} — Bio for Devs`,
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

  return (
    <>
      <Navbar />
      <div className="mx-auto max-w-6xl px-4 pt-32 pb-24 md:px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_300px]">
          {/* Main content */}
          <main className="flex flex-col gap-12">
            {/* Header */}
            <header className="flex flex-col gap-3 border-b pb-10" style={{ borderColor: "var(--color-border)" }}>
              <span
                className="font-mono text-xs uppercase tracking-widest"
                style={{ color: "var(--color-accent-green)" }}
              >
                // {t("heading")}
              </span>
              <h1
                className="font-mono text-4xl font-bold tracking-tight"
                style={{ color: "var(--color-text-primary)" }}
              >
                {t("name")}
              </h1>
              <p className="font-mono text-sm" style={{ color: "var(--color-text-muted)" }}>
                {t("role")}
              </p>
            </header>

            {/* Background */}
            <section className="flex flex-col gap-4">
              <span
                className="font-mono text-xs uppercase tracking-widest"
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
                className="font-mono text-xs uppercase tracking-widest"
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

            {/* Built with */}
            <section className="flex flex-col gap-4">
              <span
                className="font-mono text-xs uppercase tracking-widest"
                style={{ color: "var(--color-accent-green)" }}
              >
                {t("stackHeading")}
              </span>
              <p
                className="font-mono text-sm"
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
                className="font-mono text-xs uppercase tracking-widest"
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
                  className="group flex items-center gap-3 font-mono text-sm transition-opacity hover:opacity-80"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  <GithubIcon />
                  {t("github")}
                  <span className="ml-auto font-mono text-xs" style={{ color: "var(--color-text-muted)" }}>↗</span>
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 font-mono text-sm transition-opacity hover:opacity-80"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  <LinkedinIcon />
                  {t("linkedin")}
                  <span className="ml-auto font-mono text-xs" style={{ color: "var(--color-text-muted)" }}>↗</span>
                </a>
              </div>

              {/* Divider */}
              <div className="h-px" style={{ backgroundColor: "var(--color-border)" }} />

              {/* Academic profiles */}
              <div className="flex flex-col gap-1">
                <span
                  className="font-mono text-[10px] uppercase tracking-widest mb-2"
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
                    className="flex items-center gap-3 font-mono text-sm transition-opacity hover:opacity-80"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    {icon}
                    {label}
                    <span className="ml-auto font-mono text-xs" style={{ color: "var(--color-text-muted)" }}>↗</span>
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
                    className="font-mono text-xs break-all transition-opacity hover:opacity-80"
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
                className="font-mono text-xs uppercase tracking-widest"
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
      <path d="M19.586 0c-.818 0-1.508.19-2.073.565-.563.377-.97.936-1.213 1.68a12.417 12.417 0 0 0-.32 2.818v.572h-3.65v3.724h3.65v10.651h4.029V9.359h3.677l.52-3.724h-4.197V5.44c0-.692.064-1.155.198-1.39.133-.237.347-.357.64-.357h3.36V0h-4.621zM0 24h8.553V9.355H0V24zM4.277 0C1.914 0 0 1.913 0 4.277c0 2.363 1.914 4.276 4.277 4.276 2.362 0 4.277-1.913 4.277-4.276C8.554 1.913 6.639 0 4.277 0z" />
    </svg>
  );
}
