import type { Metadata } from "next";

export const BASE_URL = "https://www.biofor.dev";
export const LOCALES = ["en", "pt"] as const;
export const DEFAULT_LOCALE = "en";

export type Locale = (typeof LOCALES)[number];

export function asLocale(locale: string): Locale {
  return locale === "pt" ? "pt" : DEFAULT_LOCALE;
}

export function openGraphLocale(locale: string): "en_US" | "pt_BR" {
  return asLocale(locale) === "pt" ? "pt_BR" : "en_US";
}

export function localizedUrl(locale: string, path = ""): string {
  const cleanPath = normalizePath(path);
  return `${BASE_URL}/${asLocale(locale)}${cleanPath}`;
}

export function localizedLanguages(path = ""): Record<Locale | "x-default", string> {
  const cleanPath = normalizePath(path);

  return {
    en: localizedUrl("en", cleanPath),
    pt: localizedUrl("pt", cleanPath),
    "x-default": localizedUrl(DEFAULT_LOCALE, cleanPath),
  };
}

export function localizedAlternates(
  locale: string,
  path = "",
): Metadata["alternates"] {
  return {
    canonical: localizedUrl(locale, path),
    languages: localizedLanguages(path),
  };
}

function normalizePath(path: string): string {
  if (!path || path === "/") {
    return "";
  }

  return path.startsWith("/") ? path : `/${path}`;
}
