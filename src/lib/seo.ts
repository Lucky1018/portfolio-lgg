import { getContent, publicSocials } from "@/data/content";
import { paths, type Locale } from "@/i18n/config";

/** Données structurées schema.org (profil professionnel) pour les moteurs de recherche. */
export function personJsonLd(lang: Locale) {
  const c = getContent(lang);
  const { profile, site, experiences, education, expertise } = c;
  const url = `${site.url}${lang === "fr" ? "" : paths.home(lang)}`;
  const current = experiences.find((x) => x.current);
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    inLanguage: lang,
    mainEntity: {
      "@type": "Person",
      name: profile.fullName,
      givenName: profile.firstName,
      familyName: profile.lastName,
      jobTitle: profile.title,
      description: profile.seoDescription,
      email: `mailto:${profile.email}`,
      url,
      address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" },
      worksFor: current ? { "@type": "Organization", name: current.company } : undefined,
      alumniOf: [...new Set(education.map((e) => e.school))].map((name) => ({ "@type": "EducationalOrganization", name })),
      knowsAbout: expertise.flatMap((d) => d.items),
      knowsLanguage: ["fr", "en"],
      sameAs: publicSocials(c).map((s) => s.url),
    },
  };
  // Échappe « < » pour ne jamais fermer la balise <script> par accident
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
