"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION } from "@/lib/gsap";
import { startSmoothScroll } from "@/lib/scroll";

/**
 * Animations globales, discrètes et rapides :
 *  - barre de progression de lecture (mobile ; la règle graduée prend le relais au-delà) ;
 *  - titres [data-split] révélés ligne par ligne à leur arrivée à l'écran ;
 *  - éléments [data-reveal] qui apparaissent au défilement ;
 *  - défilement fluide (Lenis).
 * Avec « réduire les animations », rien n'est masqué ni animé.
 */
export function GlobalMotion() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => startSmoothScroll(), []);

  useGSAP(() => {
    gsap.to(bar.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    });

    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      // Titres : lignes qui montent depuis un masque
      const splits: SplitText[] = [];
      document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
        const split = SplitText.create(el, { type: "lines", mask: "lines" });
        splits.push(split);
        gsap.set(el, { autoAlpha: 1 });
        gsap.from(split.lines, {
          yPercent: 105,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      gsap.set("[data-reveal]", { autoAlpha: 0, y: 18 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 92%",
        once: true,
        onEnter: (els) => {
          // Après un saut (rechargement en bas de page, lien du menu, raccourci),
          // de nombreux éléments entrent d'un coup : ceux déjà dépassés s'affichent
          // tout de suite, et la cascade des éléments visibles reste courte.
          const passed = els.filter((el) => el.getBoundingClientRect().bottom < 0);
          const inView = els.filter((el) => !passed.includes(el));
          if (passed.length) gsap.set(passed, { autoAlpha: 1, y: 0, overwrite: true });
          if (inView.length)
            gsap.to(inView, {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              ease: "power3.out",
              stagger: Math.min(0.06, 0.3 / inView.length),
              overwrite: true,
            });
        },
      });

      return () => splits.forEach((s) => s.revert());
    });

    // Recalcule les positions une fois les polices et images chargées
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => window.removeEventListener("load", refresh);
  });

  return (
    <div
      ref={bar}
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-copper sm:hidden"
    />
  );
}
