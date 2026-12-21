import type { MetadataRoute } from "next";
import { getContent } from "@/data/content";
import { locales, paths } from "@/i18n/config";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    // Les pages /cv ne servent qu'à produire les PDF
    rules: { userAgent: "*", allow: "/", disallow: locales.map((l) => paths.cv(l)) },
    sitemap: `${getContent("fr").site.url}/sitemap.xml`,
  };
}
