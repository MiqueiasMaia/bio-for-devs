import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ClosestHit from "@/components/sections/ClosestHit";
import { CURRICULUM } from "@/lib/chapters";

/** The 404 page: what happened, where to go, and the closest real page. */
export default function NotFound() {
  const t = useTranslations("notFound");
  const locale = useLocale();
  const pt = locale === "pt";
  const start = CURRICULUM[0]?.chapters ?? [];
  const pages = [
    "/",
    "/chapters",
    "/labs",
    "/glossary",
    "/about",
    ...CURRICULUM.flatMap((p) => p.chapters.map((c) => `/chapters/${c.slug}`)),
  ];
  const titles: Record<string, string> = Object.fromEntries(
    CURRICULUM.flatMap((p) => p.chapters.map((c) => [`/chapters/${c.slug}`, `${c.number} ${pt ? c.titlePt : c.titleEn}`])),
  );

  return (
    <>
      <Navbar />
      <main className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-5 pt-32 pb-28 md:px-10 lg:grid-cols-12 lg:gap-6 lg:px-16">
        <div className="lg:col-span-7">
          <p className="text-[15px] font-bold uppercase tracking-[0.04em]" style={{ color: "var(--color-text-muted)" }}>{t("eyebrow")}</p>
          <h1
            className="mt-3.5 font-bold leading-none tracking-tight"
            style={{ color: "var(--color-primary)", fontSize: "clamp(52px, 6.2vw, 88px)" }}
          >
            {t("titleA")}
            <span style={{ color: "var(--color-brand)" }}>{t("titleB")}</span>
          </h1>
          <p className="mt-5 max-w-[560px] text-xl leading-normal md:text-[22px]" style={{ color: "var(--color-text-secondary)" }}>{t("lede")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/chapters"
              className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full px-[26px] text-[17px] font-bold"
              style={{ backgroundColor: "var(--color-primary)", color: "var(--color-on-primary)" }}
            >
              {t("browse")} <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-[52px] items-center rounded-full border px-[26px] text-[17px] font-bold"
              style={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-border)", color: "var(--color-primary)" }}
            >
              {t("home")}
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-5">
          <ClosestHit pages={pages} titles={titles} />
          <section aria-labelledby="nf-start">
            <h2 id="nf-start" className="mb-3 text-[15px] font-bold uppercase tracking-[0.04em]" style={{ color: "var(--color-text-muted)" }}>
              {t("start")}
            </h2>
            <ol className="flex flex-col gap-2">
              {start.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/chapters/${c.slug}`}
                    className="flex min-h-[52px] items-center gap-3.5 rounded-xl px-[18px]"
                    style={{ backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
                  >
                    <span className="w-[34px] flex-none text-[15px] font-bold" style={{ color: "var(--color-brand-ink)" }}>{c.number}</span>
                    <span className="flex-1 text-[17px] font-semibold">{pt ? c.titlePt : c.titleEn}</span>
                    <span aria-hidden="true" className="font-bold" style={{ color: "var(--color-accent-green)" }}>→</span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
