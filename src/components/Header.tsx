"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { getContent } from "@/data/content";
import { paths, translatePath, type Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { Shortcuts, ThemeToggle } from "./Shortcuts";

/** Lien vers la même page dans l'autre langue (rechargement complet : autre mise en page racine). */
function LanguageSwitch({ lang, className = "" }: { lang: Locale; className?: string }) {
  const pathname = usePathname();
  const t = getUi(lang).header;
  const to = t.switchLang as Locale;
  return (
    <a
      href={translatePath(pathname, to)}
      hrefLang={to}
      lang={to}
      title={t.switchLabel}
      className={`inline-flex h-11 min-w-11 items-center justify-center rounded-md px-2.5 font-mono text-sm text-fg/80 transition-colors hover:bg-panel hover:text-fg ${className}`}
    >
      <span aria-hidden>{t.switchShort}</span>
      <span className="sr-only">{t.switchLabel}</span>
    </a>
  );
}

/** Petit hexagone : la marque du site, reprise du schéma d'architecture. */
export function Mark({ className = "size-6" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 32 32" className={className}>
      <polygon points="16,3 27.26,9.5 27.26,22.5 16,29 4.74,22.5 4.74,9.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <polygon points="16,10 21.2,13 21.2,19 16,22 10.8,19 10.8,13" fill="var(--copper)" />
    </svg>
  );
}

/**
 * En-tête : navigation principale avec la section en cours, raccourcis et thème.
 * Sur mobile, le menu s'ouvre depuis un bouton en bas de l'écran (zone du pouce).
 * `home` : sur la page d'accueil les liens sont des ancres ; ailleurs ils y ramènent.
 */
export function Header({ lang, home = true }: { lang: Locale; home?: boolean }) {
  const { profile, sections } = getContent(lang);
  const ui = getUi(lang);
  const NAV = sections.filter((s) => s.nav);
  const ref = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const href = (id: string) => (home ? `#${id}` : paths.home(lang, id));
  const homeHref = home ? "#top" : paths.home(lang);

  // Masque l'en-tête en descendant, le réaffiche en remontant
  useGSAP(() => {
    const show = gsap.quickTo(ref.current, "yPercent", { duration: 0.4, ease: "power3.out" });
    ScrollTrigger.create({
      start: 160,
      end: "max",
      onUpdate: (self) => show(self.direction === 1 ? -110 : 0),
      onLeaveBack: () => show(0),
    });
  });

  // Section en cours de lecture : celle qui traverse le tiers supérieur de l'écran
  useEffect(() => {
    if (!home) return;
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const top = () => window.scrollY < window.innerHeight * 0.4 && setActive(null);
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
  }, [home, sections]);

  const close = () => sheet.current?.close();

  return (
    <>
      <header
        ref={ref}
        className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-canvas/85 backdrop-blur-md"
      >
        <div className="wrap flex h-16 items-center gap-6">
          <a
            href={homeHref}
            className="flex items-center gap-2.5 font-display text-[1.05rem] font-semibold tracking-tight"
          >
            <Mark />
            <span>
              {profile.firstName} {profile.lastName}
            </span>
          </a>

          <nav aria-label={ui.header.mainNav} className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((item) => {
                const current = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={href(item.id)}
                      aria-current={current ? "location" : undefined}
                      className={`relative inline-flex h-11 items-center rounded-md px-3.5 text-[0.95rem] transition-colors hover:text-fg ${
                        current ? "text-fg" : "text-muted"
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden
                        className={`absolute inset-x-3.5 bottom-1.5 h-[2px] origin-left bg-copper transition-transform duration-300 ${
                          current ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1 lg:ml-2">
            <LanguageSwitch lang={lang} />
            <Shortcuts lang={lang} />
            <ThemeToggle lang={lang} />
          </div>
        </div>
      </header>

      {/* Mobile et tablette : bouton de menu à portée de pouce */}
      <button
        type="button"
        onClick={() => sheet.current?.showModal()}
        aria-haspopup="dialog"
        className="fixed right-4 bottom-4 z-50 inline-flex h-12 items-center gap-2.5 rounded-full border border-strong bg-panel px-5 font-medium text-fg lg:hidden"
        style={{ marginBottom: "env(safe-area-inset-bottom)" }}
      >
        <svg aria-hidden viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M3 6h14M3 10h14M3 14h9" strokeLinecap="round" />
        </svg>
        {ui.header.menu}
      </button>

      <dialog
        ref={sheet}
        aria-label={ui.header.menu}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="mx-0 mt-auto mb-0 w-full max-w-none rounded-t-xl border-t border-rule bg-panel p-0 text-fg backdrop:bg-transparent lg:hidden"
      >
        <nav aria-label={ui.header.mobileNav} className="px-5 pt-3 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
          <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-strong" aria-hidden />
          <ul>
            <li>
              <a href={homeHref} onClick={close} className="flex h-14 items-center border-b border-rule font-display text-xl">
                {ui.home}
              </a>
            </li>
            {NAV.map((item) => (
              <li key={item.id}>
                <a
                  href={href(item.id)}
                  onClick={close}
                  aria-current={active === item.id ? "location" : undefined}
                  className="flex h-14 items-center justify-between border-b border-rule font-display text-xl aria-[current]:text-copper-fg"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-3">
            {profile.cvUrl && (
              <a href={profile.cvUrl} download className="btn btn-ghost flex-1">
                {ui.downloadCv}
              </a>
            )}
            <button type="button" onClick={close} className="btn btn-primary flex-1">
              {ui.close}
            </button>
          </div>
        </nav>
      </dialog>
    </>
  );
}
