import type { MetadataRoute } from "next";
import { CURRICULUM } from "@/lib/chapters";
import { LOCALES, localizedLanguages, localizedUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const now = new Date();

  for (const locale of LOCALES) {
    const isDefault = locale === "en";

    // Homepage
    entries.push({
      url: localizedUrl(locale),
      lastModified: now,
      changeFrequency: "monthly",
      priority: isDefault ? 1.0 : 0.9,
      alternates: {
        languages: localizedLanguages(),
      },
    });

    // Chapters index
    entries.push({
      url: localizedUrl(locale, "/chapters"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: isDefault ? 0.8 : 0.7,
      alternates: {
        languages: localizedLanguages("/chapters"),
      },
    });

    // About
    entries.push({
      url: localizedUrl(locale, "/about"),
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
      alternates: {
        languages: localizedLanguages("/about"),
      },
    });

    // Labs
    entries.push({
      url: localizedUrl(locale, "/labs"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
      alternates: {
        languages: localizedLanguages("/labs"),
      },
    });

    // Glossary
    entries.push({
      url: localizedUrl(locale, "/glossary"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
      alternates: {
        languages: localizedLanguages("/glossary"),
      },
    });

    // Individual chapters
    for (const part of CURRICULUM) {
      for (const chapter of part.chapters) {
        const path = `/chapters/${chapter.slug}`;

        entries.push({
          url: localizedUrl(locale, path),
          lastModified: now,
          changeFrequency: "weekly",
          priority: isDefault ? 0.7 : 0.6,
          alternates: {
            languages: localizedLanguages(path),
          },
        });
      }
    }
  }

  return entries;
}
