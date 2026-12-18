"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// Suivi léger du pointeur : un réticule qui suit la souris avec un peu de retard
// et affiche ses coordonnées. Le curseur normal reste visible.
// Uniquement avec une souris, et jamais si « réduire les animations » est actif.
const QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const INTERACTIVE = "a, button, [role='button'], summary, label";

export function Tracker() {
  const ring = useRef<HTMLDivElement>(null);
  const coords = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(QUERY, () => {
      const root = document.documentElement;
      const xRing = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3.out" });
      const yRing = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3.out" });
      const xTxt = gsap.quickTo(coords.current, "x", { duration: 0.6, ease: "power3.out" });
      const yTxt = gsap.quickTo(coords.current, "y", { duration: 0.6, ease: "power3.out" });
      const fmt = (n: number) => String(Math.round(n)).padStart(4, "0");

      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        root.classList.add("tracker-on");
        xRing(e.clientX);
        yRing(e.clientY);
        xTxt(e.clientX);
        yTxt(e.clientY);
        coords.current!.textContent = `x ${fmt(e.clientX)} · y ${fmt(e.clientY + window.scrollY)}`;
      };
      const over = (e: PointerEvent) => {
        const hit = (e.target as Element | null)?.closest?.(INTERACTIVE);
        root.classList.toggle("tracker-link", Boolean(hit));
      };
      const leave = () => root.classList.remove("tracker-on");

      window.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerover", over, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      return () => {
        window.removeEventListener("pointermove", move);
        document.removeEventListener("pointerover", over);
        document.documentElement.removeEventListener("pointerleave", leave);
        root.classList.remove("tracker-on", "tracker-link");
      };
    });
  });

  return (
    <>
      <div ref={ring} className="tracker-ring" aria-hidden />
      <div ref={coords} className="tracker-coords" aria-hidden />
    </>
  );
}
