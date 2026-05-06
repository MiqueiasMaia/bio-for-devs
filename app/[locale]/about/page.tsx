import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export async function generateMetadata(): Promise<Metadata> {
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

export default async function AboutPage() {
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
                  <span
                    className="ml-auto font-mono text-xs"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    ↗
                  </span>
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
                  <span
                    className="ml-auto font-mono text-xs"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    ↗
                  </span>
                </a>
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
