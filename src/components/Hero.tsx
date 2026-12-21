import type { CSSProperties } from "react";
import { getContent, sectionId } from "@/data/content";
import type { Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { HeroBackdrop } from "./HeroBackdrop";

/** Icône de téléchargement (bouton CV). */
export function DownloadIcon() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M10 3v10m0 0-4-4m4 4 4-4M4 16h12" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * Accueil : le titre est affiché dès le premier rendu (aucune attente du
 * JavaScript) ; les éléments secondaires entrent en CSS, sur un fond de
 * services reliés qui s'anime doucement.
 */
export function Hero({ lang }: { lang: Locale }) {
  const c = getContent(lang);
  const { profile } = c;
  const ui = getUi(lang);
  return (
    <section
      id="top"
      aria-labelledby="hero-titre"
      className="relative isolate flex min-h-[88svh] items-center pt-28 pb-20 sm:pt-36 lg:pb-28"
    >
      <HeroBackdrop />
      <div className="wrap relative">
        <div className="max-w-[52rem]">
          <p data-hero-fade style={step(1)} className="font-display text-xl font-medium tracking-tight">
            {profile.fullName}
          </p>
          <p data-hero-fade style={step(2)} className="mt-1 text-muted">
            {profile.title}
            {profile.titleAlt && (
              <>
                {" "}
                <span className="text-strong" aria-hidden>
                  /
                </span>{" "}
                <span lang={profile.titleAltLang || undefined}>{profile.titleAlt}</span>
              </>
            )}
          </p>

          <h1 id="hero-titre" className="display mt-10 text-[clamp(2.5rem,6vw,5.4rem)]">
            {profile.headline}
          </h1>

          <p
            data-hero-fade
            style={step(3)}
            className="prose-measure mt-8 text-lg text-fg/85 sm:text-xl sm:leading-relaxed"
          >
            {profile.intro}
          </p>

          <div data-hero-fade style={step(4)} className="mt-10 flex flex-wrap items-center gap-3">
            <a href={`#${sectionId(c, "projects")}`} className="btn btn-primary">
              {ui.hero.seeWork}
            </a>
            {profile.cvUrl && (
              <a href={profile.cvUrl} download className="btn btn-ghost bg-canvas/70">
                <DownloadIcon />
                {ui.downloadCv}
              </a>
            )}
            <a href={`#${sectionId(c, "contact")}`} className="btn px-3 text-fg/85 hover:text-copper-fg">
              {ui.hero.contactMe}
            </a>
          </div>

          <p data-hero-fade style={step(5)} className="note mt-12 flex items-center gap-2">
            <svg aria-hidden viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M8 14s5-4.6 5-8.2A5 5 0 0 0 3 5.8C3 9.4 8 14 8 14Z" />
              <circle cx="8" cy="6" r="1.8" />
            </svg>
            {profile.city}
          </p>
        </div>
      </div>
    </section>
  );
}
