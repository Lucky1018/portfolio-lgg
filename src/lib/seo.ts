import { education, experiences, expertise, profile, publicSocials, site } from "@/data/cv";

/** Données structurées schema.org (profil professionnel) pour les moteurs de recherche. */
export function personJsonLd() {
  const current = experiences.find((x) => x.current);
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: site.url,
    inLanguage: "fr",
    mainEntity: {
      "@type": "Person",
      name: profile.fullName,
      givenName: profile.firstName,
      familyName: profile.lastName,
      jobTitle: profile.title,
      description: profile.seoDescription,
      email: `mailto:${profile.email}`,
      url: site.url,
      address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" },
      worksFor: current ? { "@type": "Organization", name: current.company } : undefined,
      alumniOf: [...new Set(education.map((e) => e.school))].map((name) => ({ "@type": "EducationalOrganization", name })),
      knowsAbout: expertise.flatMap((d) => d.items),
      knowsLanguage: ["fr", "en"],
      sameAs: publicSocials().map((s) => s.url),
    },
  };
  // Échappe « < » pour ne jamais fermer la balise <script> par accident
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
