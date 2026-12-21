"use client";

import { useRef } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { scrollToTarget } from "@/lib/scroll";

// Règle graduée fixée à droite : une graduation tous les 2 %, un repère chiffré tous les 20 %.
// Le curseur indique la progression de lecture ; au survol, il devient un bouton « haut de page ».
const TICKS = Array.from({ length: 51 }, (_, i) => i * 2);

export function Ruler({ lang }: { lang: Locale }) {
  const t = getUi(lang).ruler;
  const root = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLButtonElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const ticks = root.current!.querySelectorAll<HTMLElement>("[data-tick]");
      let last = -1;
      const render = (progress: number) => {
        const pct = Math.round(progress * 100);
        marker.current!.style.top = `${progress * 100}%`;
        if (pct === last) return;
        last = pct;
        num.current!.textContent = String(pct).padStart(3, "0");
        ticks.forEach((t) => (t.dataset.on = Number(t.dataset.tick) <= pct ? "1" : "0"));
      };
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => render(self.progress),
        onRefresh: (self) => render(self.progress),
      });
      render(st.progress);
    },
    { scope: root },
  );

  return (
    <div ref={root} className="ruler">
      {TICKS.map((t) => (
        <span key={t} data-tick={t} data-on="0" aria-hidden className="ruler-tick" style={{ top: `${t}%` }}>
          {t % 20 === 0 && <span className="ruler-label">{String(t).padStart(2, "0")}</span>}
          <i style={{ width: t % 10 === 0 ? 16 : 7 }} />
        </span>
      ))}

      <button
        ref={marker}
        type="button"
        className="ruler-marker"
        style={{ top: "0%" }}
        onClick={() => scrollToTarget("top")}
        aria-label={t.label}
        title={t.title}
      >
        <span className="ruler-chip">
          <span ref={num} className="ruler-num">
            000
          </span>
          <svg className="ruler-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </span>
        <span className="ruler-pointer" aria-hidden />
      </button>
    </div>
  );
}
