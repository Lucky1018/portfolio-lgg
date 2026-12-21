"use client";

import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";

// Défilement fluide (Lenis), synchronisé avec ScrollTrigger.
// Une seule instance par page ; désactivé si « réduire les animations » est actif
// et sur les écrans tactiles, où le défilement natif reste plus agréable.

let lenis: Lenis | null = null;

export function startSmoothScroll() {
  if (lenis) return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return () => {};

  const instance = new Lenis({ anchors: true, stopInertiaOnNavigate: true });
  lenis = instance;
  instance.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => instance.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    gsap.ticker.lagSmoothing(500, 33);
    instance.destroy();
    lenis = null;
  };
}

/**
 * Fait défiler jusqu'à une section de la page d'accueil (ou tout en haut avec "top").
 * Depuis une autre page, ouvre la page d'accueil à cette section.
 */
export function scrollToTarget(target: string) {
  const el = target === "top" ? null : document.querySelector<HTMLElement>(target);
  if (target !== "top" && !el) {
    // Raccourci clavier depuis une page projet : navigation complète vers l'accueil
    if (target.startsWith("#")) {
      const home = window.location.pathname === "/en" || window.location.pathname.startsWith("/en/") ? "/en" : "/";
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.href = `${home}${target}`;
    }
    return;
  }

  if (lenis) {
    lenis.scrollTo(el ?? 0);
  } else {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
    if (el) el.scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  }
  // Place le focus clavier dans la section atteinte
  const focusTarget = el ?? document.getElementById("contenu");
  if (focusTarget) {
    if (!focusTarget.hasAttribute("tabindex")) focusTarget.setAttribute("tabindex", "-1");
    focusTarget.focus({ preventScroll: true });
  }
}

/** Place immédiatement la page en haut, ou sur l'ancre donnée (arrivée depuis une autre page). */
export function jumpTo(hash: string) {
  const el = hash.length > 1 ? document.querySelector<HTMLElement>(hash) : null;
  if (lenis) lenis.scrollTo(el ?? 0, { immediate: true, force: true });
  else if (el) el.scrollIntoView({ behavior: "auto" });
  else window.scrollTo(0, 0);
}
