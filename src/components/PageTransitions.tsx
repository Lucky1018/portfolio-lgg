"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { jumpTo } from "@/lib/scroll";
import { getContent, projectBySlug } from "@/data/content";
import { localeOf, projectSlugOf } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { Mark } from "./Header";

/** Nom de la page de destination, affiché sur le rideau. */
function destinationLabel(url: URL) {
  const lang = localeOf(url.pathname);
  const c = getContent(lang);
  const ui = getUi(lang);
  const slug = projectSlugOf(url.pathname);
  if (slug) return projectBySlug(c, slug)?.title ?? ui.transition.project;
  const id = url.hash.slice(1);
  return c.sections.find((s) => s.id === id)?.label ?? ui.home;
}

/**
 * Transition entre les pages : au clic sur un lien interne vers une autre page,
 * un rideau monte et affiche le nom de la destination. Derrière lui, la nouvelle
 * page s'ouvre directement en haut (ou sur la section visée), puis le rideau se
 * retire. La page quittée ne défile pas.
 * Retour/avance du navigateur : comportement normal.
 * Désactivée avec « réduire les animations ».
 */
export function PageTransitions({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const pending = useRef(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const onClick = async (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      // Même page (ancre) : laissé au défilement fluide habituel
      if (url.pathname === location.pathname) return;
      if (/\.[a-z0-9]+$/i.test(url.pathname)) return; // fichier (PDF…)
      // Autre langue : autre mise en page racine, Next.js recharge la page entière
      if (localeOf(url.pathname) !== localeOf(location.pathname)) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      e.preventDefault();
      if (pending.current) return;
      pending.current = true;
      setLabel(destinationLabel(url));

      const el = curtain.current!;
      gsap.killTweensOf(el);
      await gsap
        .timeline()
        .set(el, { visibility: "visible", yPercent: 100 })
        .to(el, { yPercent: 0, duration: 0.45, ease: "power3.inOut" })
        .fromTo(el.querySelector("[data-curtain-text]"), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" }, "-=0.2");
      router.push(url.pathname + url.search + url.hash, { scroll: false });
      // Filet de sécurité : le rideau ne reste jamais affiché
      window.setTimeout(() => pending.current && reveal(), 5000);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  function reveal() {
    pending.current = false;
    const el = curtain.current;
    if (!el) return;
    gsap
      .timeline()
      .to(el.querySelector("[data-curtain-text]"), { opacity: 0, duration: 0.2 })
      .to(el, { yPercent: -100, duration: 0.55, ease: "power3.inOut" }, "<0.05")
      .set(el, { visibility: "hidden" });
  }

  // Nouvelle page affichée : on se place derrière le rideau, puis il se retire
  useEffect(() => {
    if (!pending.current) return;
    // Deux images : la nouvelle page a initialisé son défilement et ses animations
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        jumpTo(location.hash);
        reveal();
      }),
    );
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <>
      {children}
      <div
        ref={curtain}
        aria-hidden
        className="invisible fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 bg-panel"
      >
        <div data-curtain-text className="flex flex-col items-center gap-5 text-center">
          <Mark className="size-8 text-copper" />
          <p className="font-display text-3xl font-medium tracking-tight sm:text-5xl">{label}</p>
          <span className="block h-px w-24 overflow-hidden bg-rule">
            <span className="curtain-bar block h-full w-full bg-copper" />
          </span>
        </div>
      </div>
    </>
  );
}
