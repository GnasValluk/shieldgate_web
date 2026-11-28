import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { site, siteUrl } from "@/lib/site";

const paths = ["", "/download", "/changelog", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified: new Date(site.releaseDate),
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.7,
      alternates: {
        languages: {
          vi: `${siteUrl}/vi${path}`,
          en: `${siteUrl}/en${path}`,
        },
      },
    })),
  );
}
