"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { useTheme } from "@/lib/theme";
import Mark from "@/components/brand/Mark";

const LINKS = [
  { href: "/chapters" as const, key: "chapters" },
  { href: "/labs" as const, key: "labs" },
  { href: "/glossary" as const, key: "glossary" },
  { href: "/about" as const, key: "about" },
];

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const otherLocale = locale === "en" ? "pt" : "en";
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{ backgroundColor: "var(--color-background)" }}
    >
      <nav className="mx-auto flex h-16 max-w-[1440px] items-center gap-8 px-4 md:px-16" aria-label="Main">
        <Link href="/" className="flex items-center gap-2.5" style={{ color: "var(--color-primary)" }}>
          <Mark size={28} />
          <span className="font-wordmark text-xl font-bold tracking-tight">Bio for Devs</span>
        </Link>

        <div className="hidden h-16 items-stretch gap-8 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className="flex items-center text-base font-semibold transition-colors"
              style={
                isActive(l.href)
                  ? { color: "var(--color-text-primary)", boxShadow: "inset 0 -3px 0 var(--color-primary)" }
                  : { color: "var(--color-text-muted)" }
              }
            >
              {t(l.key)}
            </Link>
          ))}
        </div>

        <div className="ml-auto hidden items-center gap-3 md:flex">
          <Link
            href={pathname}
            locale={otherLocale}
            lang={otherLocale === "pt" ? "pt-BR" : "en"}
            aria-label={otherLocale === "pt" ? "Ler em português" : "Read in English"}
            className="px-2 text-[15px] font-semibold"
            style={{ color: "var(--color-text-muted)" }}
          >
            {t("switchLanguage")}
          </Link>
          <ThemeButton theme={theme} onClick={toggle} label={t("toggleTheme")} />
          <Link
            href="/chapters/the-gap"
            className="inline-flex h-10 items-center rounded-full px-5 text-[15px] font-semibold transition-colors"
            style={{ backgroundColor: "var(--color-primary)", color: "var(--color-on-primary)" }}
          >
            {t("startReading")}
          </Link>
        </div>

        <div className="ml-auto flex items-center gap-2 md:hidden">
          <ThemeButton theme={theme} onClick={toggle} label={t("toggleTheme")} />
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full"
            style={{ color: "var(--color-text-primary)" }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="px-4 pb-4 md:hidden" style={{ backgroundColor: "var(--color-background)" }}>
          <div className="flex flex-col gap-1 rounded-2xl p-2" style={{ backgroundColor: "var(--color-surface)" }}>
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-semibold"
                style={isActive(l.href) ? { backgroundColor: "var(--color-surface-hover)", color: "var(--color-primary)" } : { color: "var(--color-text-primary)" }}
              >
                {t(l.key)}
              </Link>
            ))}
            <div className="flex items-center justify-between px-4 py-3">
              <Link href={pathname} locale={otherLocale} className="text-base font-semibold" style={{ color: "var(--color-text-muted)" }}>
                {t("switchLanguage")}
              </Link>
              <Link
                href="/chapters/the-gap"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-11 items-center rounded-full px-5 text-base font-semibold"
                style={{ backgroundColor: "var(--color-primary)", color: "var(--color-on-primary)" }}
              >
                {t("startReading")}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function ThemeButton({ theme, onClick, label }: { theme: string; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full transition-colors"
      style={{ backgroundColor: "var(--color-surface)", color: "var(--color-primary)" }}
    >
      {theme === "dark" ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
        </svg>
      )}
    </button>
  );
}
