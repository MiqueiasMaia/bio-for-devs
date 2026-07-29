"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { useTheme } from "@/lib/theme";

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const otherLocale = locale === "en" ? "pt" : "en";

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{
        backgroundColor: "var(--color-background)",
        borderColor: "var(--color-border)",
      }}
    >
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="font-brand text-sm font-bold tracking-tight transition-colors"
          style={{ color: "var(--color-accent-green)" }}
        >
          bio-for-devs
          <span
            className="ml-0.5 animate-pulse"
            style={{ color: "var(--color-accent-green)" }}
          >
            _
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/chapters"
            className="font-brand text-xs uppercase tracking-widest transition-colors hover:opacity-100"
            style={{ color: "var(--color-text-muted)" }}
          >
            {t("chapters")}
          </Link>
          <Link
            href="/labs"
            className="font-brand text-xs uppercase tracking-widest transition-colors hover:opacity-100"
            style={{ color: "var(--color-text-muted)" }}
          >
            {t("labs")}
          </Link>
          <Link
            href="/about"
            className="font-brand text-xs uppercase tracking-widest transition-colors"
            style={{ color: "var(--color-text-muted)" }}
          >
            {t("about")}
          </Link>

          {/* Language switcher */}
          <Link
            href={pathname}
            locale={otherLocale}
            className="font-brand text-xs uppercase tracking-widest border px-2 py-1 transition-colors"
            style={{
              color: "var(--color-text-muted)",
              borderColor: "var(--color-border-bright)",
            }}
          >
            {t("switchLanguage")}
          </Link>

          {/* Theme toggle */}
          <button
            onClick={toggle}
            aria-label={t("toggleTheme")}
            className="flex h-7 w-7 items-center justify-center border transition-colors"
            style={{ borderColor: "var(--color-border-bright)" }}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* CTA */}
          <Link
            href="/chapters"
            className="font-brand text-xs font-bold px-4 py-2 border transition-all hover:opacity-80"
            style={{
              color: "var(--color-background)",
              backgroundColor: "var(--color-accent-green)",
              borderColor: "var(--color-accent-green)",
            }}
          >
            {t("startReading")}
          </Link>
        </div>

        {/* Mobile: theme + hamburger */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={toggle}
            aria-label={t("toggleTheme")}
            className="flex h-7 w-7 items-center justify-center border"
            style={{ borderColor: "var(--color-border-bright)" }}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            className="flex h-7 w-7 flex-col items-center justify-center gap-1.5"
          >
            <span
              className="block h-px w-5 transition-all"
              style={{
                backgroundColor: "var(--color-text-primary)",
                transform: menuOpen ? "rotate(45deg) translateY(4px)" : "none",
              }}
            />
            <span
              className="block h-px w-5 transition-all"
              style={{
                backgroundColor: "var(--color-text-primary)",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block h-px w-5 transition-all"
              style={{
                backgroundColor: "var(--color-text-primary)",
                transform: menuOpen
                  ? "rotate(-45deg) translateY(-4px)"
                  : "none",
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="border-t md:hidden"
          style={{
            backgroundColor: "var(--color-background)",
            borderColor: "var(--color-border)",
          }}
        >
          <div className="flex flex-col gap-0 px-4 py-2">
            {[
              { href: "/chapters" as const, label: t("chapters") },
              { href: "/labs" as const, label: t("labs") },
              { href: "/about" as const, label: t("about") },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b py-3 font-brand text-xs uppercase tracking-widest"
                style={{
                  color: "var(--color-text-muted)",
                  borderColor: "var(--color-border)",
                }}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center justify-between py-3">
              <Link
                href={pathname}
                locale={otherLocale}
                className="font-brand text-xs uppercase tracking-widest"
                style={{ color: "var(--color-text-muted)" }}
              >
                {t("switchLanguage")}
              </Link>
              <Link
                href="/chapters"
                onClick={() => setMenuOpen(false)}
                className="font-brand text-xs font-bold px-4 py-2"
                style={{
                  color: "var(--color-background)",
                  backgroundColor: "var(--color-accent-green)",
                }}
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

function SunIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      style={{ color: "var(--color-text-muted)" }}
    >
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      style={{ color: "var(--color-text-muted)" }}
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
