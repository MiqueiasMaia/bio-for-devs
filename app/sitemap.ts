import type { MetadataRoute } from "next";
import { CURRICULUM } from "@/lib/chapters";

const BASE_URL = "https://www.biofor.dev";
const LOCALES = ["en", "pt"];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const now = new Date();

  for (const locale of LOCALES) {
    // Homepage
    entries.push({
      url: `${BASE_URL}/${locale}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1.0,
    });

    // Chapters index
    entries.push({
      url: `${BASE_URL}/${locale}/chapters`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    });

    // About
    entries.push({
      url: `${BASE_URL}/${locale}/about`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
    });

    // Individual chapters
    for (const part of CURRICULUM) {
      for (const chapter of part.chapters) {
        entries.push({
          url: `${BASE_URL}/${locale}/chapters/${chapter.slug}`,
          lastModified: now,
          changeFrequency: "yearly",
          priority: 0.7,
        });
      }
    }
  }

  return entries;
}
