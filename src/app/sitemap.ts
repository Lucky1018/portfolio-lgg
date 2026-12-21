import type { MetadataRoute } from "next";
import { getContent } from "@/data/content";
import { locales, paths, type Locale } from "@/i18n/config";

export const dynamic = "force-static";

/** Chaque page existe en français et en anglais ; les deux versions sont liées (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  const { site, projects } = getContent("fr");
  const abs = (path: string) => `${site.url}${path === "/" ? "" : path}`;
  const entry = (pathFor: (l: Locale) => string, priority: number, changeFrequency: "monthly" | "yearly") =>
    locales.map((lang) => ({
      url: abs(pathFor(lang)),
      changeFrequency,
      priority,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, abs(pathFor(l))])) },
    }));
  return [
    ...entry((l) => paths.home(l), 1, "monthly"),
    ...projects.flatMap((p) => entry((l) => paths.project(l, p.slug), 0.7, "yearly")),
  ];
}
