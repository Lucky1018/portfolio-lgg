import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Expertise } from "@/components/Expertise";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { GlobalMotion } from "@/components/motion";
import { Profile } from "@/components/Profile";
import { Projects } from "@/components/Projects";
import { Ruler } from "@/components/Ruler";
import { Tracker } from "@/components/Tracker";
import type { Locale } from "@/i18n/config";
import { personJsonLd } from "@/lib/seo";
import { SkipLink } from "./SkipLink";

export function HomeView({ lang }: { lang: Locale }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd(lang) }} />
      <SkipLink lang={lang} />
      <GlobalMotion />
      <Header lang={lang} />
      <Ruler lang={lang} />
      <Tracker />
      <main id="contenu">
        <Hero lang={lang} />
        <Manifesto lang={lang} />
        <Profile lang={lang} />
        <Expertise lang={lang} />
        <Experience lang={lang} />
        <Projects lang={lang} />
        <Education lang={lang} />
        <Contact lang={lang} />
      </main>
    </>
  );
}
