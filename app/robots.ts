import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/_next/static/media/", "/api/"],
      },
    ],
    sitemap: "https://www.biofor.dev/sitemap.xml",
    host: "https://www.biofor.dev",
  };
}
