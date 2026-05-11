import type { MetadataRoute } from "next";
import { CURRICULUM } from "@/lib/chapters";

const BASE_URL = "https://www.biofor.dev";
const LOCALES = ["en", "pt"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const now = new Date();

  for (const locale of LOCALES) {
    const isDefault = locale === "en";

    // Homepage — EN also listed as root for x-default
    entries.push({
      url: `${BASE_URL}/${locale}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: isDefault ? 1.0 : 0.9,
      alternates: {
        languages: {
          en: `${BASE_URL}/en`,
          pt: `${BASE_URL}/pt`,
          "x-default": `${BASE_URL}/en`,
        },
      },
    });

    // Chapters index
    entries.push({
      url: `${BASE_URL}/${locale}/chapters`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: isDefault ? 0.8 : 0.7,
      alternates: {
        languages: {
          en: `${BASE_URL}/en/chapters`,
          pt: `${BASE_URL}/pt/chapters`,
        },
      },
    });

    // About
    entries.push({
      url: `${BASE_URL}/${locale}/about`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
      alternates: {
        languages: {
          en: `${BASE_URL}/en/about`,
          pt: `${BASE_URL}/pt/about`,
        },
      },
    });

    // Individual chapters
    for (const part of CURRICULUM) {
      for (const chapter of part.chapters) {
        entries.push({
          url: `${BASE_URL}/${locale}/chapters/${chapter.slug}`,
          lastModified: now,
          changeFrequency: "weekly",
          priority: isDefault ? 0.7 : 0.6,
          alternates: {
            languages: {
              en: `${BASE_URL}/en/chapters/${chapter.slug}`,
              pt: `${BASE_URL}/pt/chapters/${chapter.slug}`,
            },
          },
        });
      }
    }
  }

  return entries;
}
