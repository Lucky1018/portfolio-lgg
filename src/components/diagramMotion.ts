"use client";

import type { RefObject } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";

/**
 * Anime un <SystemDiagram> contenu dans `scope` :
 * le cœur apparaît, l'anneau des ports s'ouvre, les connexions se tracent,
 * puis de petits paquets circulent lentement entre adaptateurs et ports.
 * `onScroll` : l'animation démarre quand le schéma arrive à l'écran.
 */
export function useDiagramMotion(scope: RefObject<HTMLElement | null>, { onScroll = true, delay = 0 } = {}) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const root = scope.current;
        if (!root) return;
        const q = gsap.utils.selector(root);
        gsap.set(root, { visibility: "visible" });

        const tl = gsap.timeline({
          delay,
          defaults: { ease: "power3.out" },
          scrollTrigger: onScroll ? { trigger: root, start: "top 80%", once: true } : undefined,
        });
        tl.from(q("[data-sd-core]"), { scale: 0.6, opacity: 0, transformOrigin: "50% 50%", duration: 0.8 })
          .from(q("[data-sd-ring]"), { scale: 0.85, opacity: 0, transformOrigin: "50% 50%", duration: 0.8 }, "-=0.5")
          .from(q("[data-sd-draw]"), { drawSVG: "0%", duration: 0.7, stagger: 0.06 }, "-=0.4")
          .from(q("[data-sd-box]"), { opacity: 0, scale: 0.92, duration: 0.5, stagger: 0.06 }, "-=0.6")
          .from(q("[data-sd-fade]"), { opacity: 0, duration: 0.6 }, "-=0.3");

        // Paquets : un aller lent, puis une pause, en boucle
        tl.add(() => {
          q("[data-sd-packet]").forEach((el: Element, i: number) => {
            const d = (el as SVGElement).dataset;
            gsap
              .timeline({ repeat: -1, delay: i * 0.55, repeatDelay: 2.2 })
              .set(el, { attr: { cx: Number(d.x1), cy: Number(d.y1) }, opacity: 0 })
              .to(el, { opacity: 1, duration: 0.2 })
              .to(el, { attr: { cx: Number(d.x2), cy: Number(d.y2) }, duration: 1.4, ease: "sine.inOut" }, "<")
              .to(el, { opacity: 0, duration: 0.25 });
          });
        });
      });
    },
    { scope },
  );
}
