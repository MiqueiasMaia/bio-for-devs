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
  en: "About Manoel Miqueias Maia — PhD student at Fiocruz Ceará and Research Scholar at UIUC, professor, and developer. Creator of Bio for Devs, a biology guide for software developers.",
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

  const profiles = [
    { label: "Google Scholar", note: t("profiles.scholar"), href: SCHOLAR_URL },
    { label: "ORCID", note: "0000-0001-6712-0769", href: ORCID_URL },
    { label: "Lattes", note: t("profiles.lattes"), href: LATTES_URL },
    { label: "ResearchGate", note: "Manoel-Maia-2", href: RESEARCHGATE_URL },
    { label: "LinkedIn", note: "miqueias-maia", href: LINKEDIN_URL },
    { label: "GitHub", note: "MiqueiasMaia", href: GITHUB_URL },
  ];
  const stack = t("stack").replace(/\.$/, "").split(",").map((s) => s.trim());
  const card = "rounded-2xl px-7 py-7 md:px-9 md:py-8";
  const cardStyle = { backgroundColor: "var(--color-surface)" };
  const label = "mb-3.5 text-[15px] font-bold uppercase tracking-[0.04em]";
  const labelStyle = { color: "var(--color-text-muted)" };
  const collabHref = `mailto:${EMAILS[0]}?subject=${encodeURIComponent("Bio for Devs — collaboration")}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-6 px-5 pt-28 pb-24 md:px-10 lg:grid-cols-12 lg:px-16">
        <aside className="order-2 flex flex-col gap-6 lg:order-none lg:col-span-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/author.jpg"
            alt={t("portraitAlt")}
            width={240}
            height={240}
            className="hidden h-[240px] w-[240px] rounded-full object-cover lg:block"
            style={{ boxShadow: "0 0 0 6px var(--color-surface)" }}
          />
          <section aria-labelledby="about-profiles" className="rounded-2xl px-7 py-6" style={cardStyle}>
            <h2 id="about-profiles" className={label} style={labelStyle}>{t("profilesHeading")}</h2>
            <ul>
              {profiles.map((p) => (
                <li key={p.label}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[52px] items-center gap-3 px-1"
                    style={{ boxShadow: "inset 0 -1px 0 var(--color-surface-hover)", color: "var(--color-text-primary)" }}
                  >
                    <span className="w-[118px] flex-none text-base font-bold md:w-[132px]">{p.label}</span>
                    <span className="min-w-0 flex-1 truncate text-[15px]" style={{ color: "var(--color-text-muted)" }}>{p.note}</span>
                    <span aria-hidden="true" className="font-bold" style={{ color: "var(--color-accent-green)" }}>↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </aside>

        <div className="order-1 flex flex-col gap-6 lg:order-none lg:col-span-8">
          <header>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/author.jpg"
              alt=""
              width={120}
              height={120}
              className="mb-6 block h-[120px] w-[120px] rounded-full object-cover lg:hidden"
              style={{ boxShadow: "0 0 0 5px var(--color-surface)" }}
            />
            <p className={label.replace("mb-3.5 ", "")} style={labelStyle}>{t("eyebrow")}</p>
            <h1
              className="mt-3 font-bold leading-[1.02] tracking-tight"
              style={{ color: "var(--color-primary)", fontSize: "clamp(44px, 5.2vw, 72px)" }}
            >
              {t("nameA")} <span style={{ color: "var(--color-brand)" }}>{t("nameB")}</span>
            </h1>
            <p className="mt-4 text-xl font-semibold leading-snug md:text-[22px]" style={{ color: "var(--color-text-secondary)" }}>
              {t("role")}
            </p>
          </header>

          <section aria-labelledby="about-bg" className={card} style={cardStyle}>
            <h2 id="about-bg" className={label} style={labelStyle}>{t("bioHeading")}</h2>
            <p className="text-[19px] leading-[1.6]" style={{ color: "var(--color-text-primary)" }}>{t("bio")}</p>
          </section>

          <section aria-labelledby="about-why" className={card} style={cardStyle}>
            <h2 id="about-why" className={label} style={labelStyle}>{t("whyHeading")}</h2>
            <p className="text-[19px] leading-[1.6]" style={{ color: "var(--color-text-primary)" }}>{t("why")}</p>
          </section>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <section aria-labelledby="about-ref" className={card} style={cardStyle}>
              <h2 id="about-ref" className={label} style={labelStyle}>{t("referenceHeading")}</h2>
              <p className="text-[17px] leading-[1.6]" style={{ color: "var(--color-text-primary)" }}>{t("reference")}</p>
            </section>
            <section aria-labelledby="about-stack" className={card} style={cardStyle}>
              <h2 id="about-stack" className={label} style={labelStyle}>{t("stackHeading")}</h2>
              <ul className="flex flex-wrap gap-2">
                {stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full px-3.5 py-1.5 text-[15px] font-semibold"
                    style={{ backgroundColor: "var(--color-surface-hover)", color: "var(--color-primary)" }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section
            aria-labelledby="about-collab"
            className="flex flex-wrap items-center gap-x-10 gap-y-6 rounded-2xl p-9"
            style={{ backgroundColor: "var(--color-footer)", color: "#FFFFFF" }}
          >
            <div className="min-w-0 flex-[1_1_420px]">
              <h2 id="about-collab" className="text-[30px] font-bold leading-tight tracking-tight">{t("collabHeading")}</h2>
              <p className="mt-3 text-lg leading-[1.6]" style={{ color: "rgba(243, 244, 246, 0.86)" }}>{t("collab")}</p>
            </div>
            <a
              href={collabHref}
              className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full px-7 text-[17px] font-bold"
              style={{ backgroundColor: "#FFFFFF", color: "#13294B" }}
            >
              {t("collabCta")} <span aria-hidden="true">→</span>
            </a>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
