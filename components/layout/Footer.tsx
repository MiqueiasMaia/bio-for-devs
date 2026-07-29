import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();
  const otherLocale = locale === "en" ? "pt" : "en";

  return (
    <footer
      className="border-t"
      style={{ borderColor: "var(--color-border)" }}
    >
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="flex flex-col items-center gap-2 md:items-start">
            <span
              className="font-brand text-sm font-bold"
              style={{ color: "var(--color-accent-green)" }}
            >
              bio-for-devs_
            </span>
            <p
              className="font-brand text-xs"
              style={{ color: "var(--color-text-muted)" }}
            >
              {t("tagline")}
            </p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <span
              className="font-brand text-xs"
              style={{ color: "var(--color-text-muted)" }}
            >
              {t("madeBy")}{" "}
              <span style={{ color: "var(--color-text-secondary)" }}>
                {t("author")}
              </span>
            </span>

            <a
              href="https://github.com/miqueiasmaia"
              target="_blank"
              rel="noopener noreferrer"
              className="font-brand text-xs transition-colors hover:opacity-100"
              style={{ color: "var(--color-text-muted)" }}
            >
              {t("github")}
            </a>

            <Link
              href="/"
              locale={otherLocale}
              className="font-brand text-xs border px-2 py-1 transition-colors hover:opacity-80"
              style={{
                color: "var(--color-text-muted)",
                borderColor: "var(--color-border-bright)",
              }}
            >
              {t("switchLanguage")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
