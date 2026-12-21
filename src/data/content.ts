// Contenu du site par langue. Les textes sont dans cv.ts (français) et cv.en.ts (anglais).

import type { Locale } from "@/i18n/config";
import * as fr from "./cv";
import * as en from "./cv.en";
import type { SectionKey } from "./cv";

const build = (c: typeof fr | typeof en) => ({
  site: c.site,
  profile: c.profile,
  manifesto: c.manifesto,
  keyFacts: c.keyFacts,
  profileBlocks: c.profileBlocks,
  approach: c.approach,
  expertise: c.expertise,
  experiences: c.experiences,
  projects: c.projects,
  education: c.education,
  volunteering: c.volunteering,
  interests: c.interests,
  sections: c.sections,
});

export type Content = ReturnType<typeof build>;

const CONTENT: Record<Locale, Content> = { fr: build(fr), en: build(en) };

export const getContent = (lang: Locale) => CONTENT[lang];

export const publicSocials = (c: Content) => c.profile.socials.filter((s) => s.url);
export const projectBySlug = (c: Content, slug: string) => c.projects.find((p) => p.slug === slug);
/** Ancre d'une section de l'accueil dans la langue du contenu. */
export const sectionId = (c: Content, key: SectionKey) => c.sections.find((s) => s.key === key)!.id;
