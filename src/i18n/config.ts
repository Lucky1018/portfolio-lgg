// Langues du site : le français à la racine (/), l'anglais sous /en.

export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

/** Segment des pages projet dans l'adresse, par langue. */
const PROJECTS_SEGMENT: Record<Locale, string> = { fr: "projets", en: "projects" };

const base = (lang: Locale) => (lang === "fr" ? "" : "/en");

export const paths = {
  /** Accueil, éventuellement sur une section (ancre). */
  home: (lang: Locale, hash?: string) => `${base(lang) || "/"}${hash ? `#${hash}` : ""}`,
  project: (lang: Locale, slug: string) => `${base(lang)}/${PROJECTS_SEGMENT[lang]}/${slug}`,
  cv: (lang: Locale) => `${base(lang)}/cv`,
};

/** Langue d'une adresse du site. */
export function localeOf(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";
}

/** Slug d'une page projet, quelle que soit la langue (sinon null). */
export function projectSlugOf(pathname: string): string | null {
  return pathname.match(/^(?:\/en)?\/(?:projets|projects)\/([^/]+)\/?$/)?.[1] ?? null;
}

/** Même page dans l'autre langue. */
export function translatePath(pathname: string, to: Locale): string {
  const slug = projectSlugOf(pathname);
  if (slug) return paths.project(to, slug);
  if (/^(?:\/en)?\/cv\/?$/.test(pathname)) return paths.cv(to);
  return paths.home(to);
}

/** Adresses de chaque langue, pour les balises hreflang et le plan du site. */
export function alternates(pathFor: (lang: Locale) => string) {
  return {
    fr: pathFor("fr"),
    en: pathFor("en"),
    "x-default": pathFor(defaultLocale),
  };
}
