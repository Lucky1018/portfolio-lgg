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
import { personJsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd() }} />
      <a
        href="#contenu"
        className="sr-only z-[100] rounded-md bg-copper px-4 py-2 font-medium text-on-copper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Aller au contenu
      </a>
      <GlobalMotion />
      <Header />
      <Ruler />
      <Tracker />
      <main id="contenu">
        <Hero />
        <Manifesto />
        <Profile />
        <Expertise />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
    </>
  );
}
