import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import Mark from "@/components/brand/Mark";

const MUTED = "rgba(243, 244, 246, 0.72)";

const AUTHOR_LINKS = [
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=Nk5txOoAAAAJ&hl=en" },
  { label: "ORCID", href: "https://orcid.org/0000-0001-6712-0769" },
  { label: "Lattes", href: "http://lattes.cnpq.br/3930766444584126" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/miqueias-maia" },
  { label: "GitHub", href: "https://github.com/MiqueiasMaia" },
];

export default function Footer() {
  const t = useTranslations("home");
  const tn = useTranslations("nav");
  const locale = useLocale();
  const otherLocale = locale === "en" ? "pt" : "en";

  const col = (title: string, items: React.ReactNode[]) => (
    <div>
      <h3 className="text-sm font-semibold" style={{ color: MUTED }}>{title}</h3>
      <ul className="mt-3.5 flex flex-col gap-2.5 text-base">{items.map((it, i) => <li key={i}>{it}</li>)}</ul>
    </div>
  );
  const linkCls = "text-white hover:underline";

  return (
    <footer style={{ backgroundColor: "var(--color-footer)", color: "#FFFFFF" }}>
      <div className="mx-auto max-w-[1440px] px-4 pt-[72px] pb-9 md:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-[18px] lg:col-span-5">
            <Link href="/" className="flex items-center gap-3 text-white">
              <Mark size={36} />
              <span className="font-wordmark text-[26px] font-bold tracking-tight">Bio for Devs</span>
            </Link>
            <p className="text-[28px] font-bold leading-tight tracking-tight">{t("footerTagline")}</p>
            <div className="mt-1.5 flex flex-wrap gap-3">
              <Link href="/chapters/the-gap" className="inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-6 text-[17px] font-bold" style={{ color: "#13294B" }}>
                {t("ctaPrimary")} <span aria-hidden="true">→</span>
              </Link>
              <Link href="/about" className="inline-flex h-12 items-center rounded-full border px-6 text-[17px] font-bold text-white" style={{ borderColor: "rgba(243, 244, 246, 0.5)" }}>
                {t("collab")}
              </Link>
            </div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            {col(t("footerRead"), [
              <Link key="c" href="/chapters" className={linkCls}>{tn("chapters")}</Link>,
              <Link key="l" href="/labs" className={linkCls}>{tn("labs")}</Link>,
              <Link key="g" href="/glossary" className={linkCls}>{tn("glossary")}</Link>,
              <Link key="h" href="/chapters/how-to-read-this-site" className={linkCls}>{t("howToRead")}</Link>,
            ])}
            {col(t("footerAuthor"), [
              <Link key="a" href="/about" className={linkCls}>{tn("about")}</Link>,
              ...AUTHOR_LINKS.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={linkCls}>{l.label}</a>
              )),
            ])}
            {col(t("footerProject"), [
              <Link key="s" href="/about" className={linkCls}>{t("suggest")}</Link>,
              <Link key="lang" href="/" locale={otherLocale} lang={otherLocale === "pt" ? "pt-BR" : "en"} className={linkCls}>
                {otherLocale === "pt" ? "Português" : "English"}
              </Link>,
            ])}
          </nav>
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 pt-6 text-sm" style={{ color: MUTED, boxShadow: "inset 0 1px 0 rgba(243, 244, 246, 0.16)" }}>
          <span>{t("credits")}</span>
          <span>{t("authorBasedOn")}</span>
          <span className="lg:ml-auto">
            {t("license")}{" "}
            <a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noopener noreferrer" className="text-white underline">CC BY-NC 4.0</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
