"use client";

import { useEffect, useRef, type CSSProperties } from "react";

// Fond animé de l'accueil : un réseau de services reliés par des routes
// orthogonales, sur lesquelles circulent de petites impulsions cuivrées.
// Purement décoratif (aria-hidden), animé en CSS, mis en pause hors de l'écran
// et désactivé avec « réduire les animations ».

type Node = { x: number; y: number; label?: string; service?: boolean };

const NODES: Node[] = [
  { x: 560, y: 120 },
  { x: 760, y: 120, label: "api", service: true },
  { x: 960, y: 200 },
  { x: 1120, y: 120, label: "auth", service: true },
  { x: 640, y: 320 },
  { x: 880, y: 360, label: "core", service: true },
  { x: 1080, y: 440 },
  { x: 720, y: 560, label: "queue", service: true },
  { x: 960, y: 600 },
  { x: 1120, y: 640, label: "db", service: true },
  { x: 480, y: 480 },
  { x: 400, y: 240 },
];

/** Routes entre services ; `pulse` = durée (s) de l'impulsion, absente = route au repos. */
const ROUTES: { d: string; pulse?: number; delay?: number }[] = [
  { d: "M560 120V240H640V320", pulse: 7, delay: -1 },
  { d: "M760 120V240H880V360", pulse: 6, delay: -3 },
  { d: "M960 200H1040V120H1120", pulse: 8, delay: -5 },
  { d: "M640 320H760V360H880", pulse: 5.5, delay: -2 },
  { d: "M880 360V440H1080", pulse: 7.5, delay: -6 },
  { d: "M640 320V480H720V560" },
  { d: "M720 560H840V600H960", pulse: 6.5, delay: -4 },
  { d: "M1080 440V560H1120V640" },
  { d: "M480 480V560H720", pulse: 9, delay: -7 },
  { d: "M960 200V300H880V360" },
  { d: "M960 600V640H1120", pulse: 8.5, delay: -2.5 },
  { d: "M760 120H880V200H960" },
  { d: "M400 240H480V120H560" },
];

export function HeroBackdrop() {
  const ref = useRef<SVGSVGElement>(null);

  // Met l'animation en pause quand l'accueil n'est plus visible
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("is-paused", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div aria-hidden className="hero-backdrop pointer-events-none absolute inset-0 overflow-hidden">
      <svg ref={ref} viewBox="0 0 1200 720" preserveAspectRatio="xMaxYMid slice" className="h-full w-full">
        {/* Routes au repos */}
        {ROUTES.map((r) => (
          <path key={r.d} d={r.d} fill="none" stroke="var(--rule)" strokeWidth="1.25" />
        ))}
        {/* Impulsions */}
        {ROUTES.filter((r) => r.pulse).map((r) => (
          <path
            key={`p-${r.d}`}
            d={r.d}
            pathLength={100}
            fill="none"
            stroke="var(--copper)"
            strokeWidth="1.75"
            strokeLinecap="round"
            className="hero-pulse"
            style={{ "--dur": `${r.pulse}s`, "--delay": `${r.delay ?? 0}s` } as CSSProperties}
          />
        ))}
        {/* Services et nœuds */}
        {NODES.map((n, i) =>
          n.service ? (
            <g key={i}>
              <rect
                x={n.x - 16}
                y={n.y - 10}
                width="32"
                height="20"
                rx="4"
                fill="var(--canvas)"
                stroke="var(--strong)"
                strokeWidth="1.25"
              />
              <rect x={n.x - 8} y={n.y - 2} width="16" height="4" rx="2" fill="var(--strong)" />
              <text
                x={n.x + 24}
                y={n.y + 4}
                fill="var(--muted)"
                className="font-mono text-[12px]"
                opacity="0.8"
              >
                {n.label}
              </text>
            </g>
          ) : (
            <rect
              key={i}
              x={n.x - 4}
              y={n.y - 4}
              width="8"
              height="8"
              fill="var(--canvas)"
              stroke="var(--strong)"
              strokeWidth="1.25"
              className={i % 3 === 0 ? "hero-node" : undefined}
              style={{ "--delay": `${-i * 0.7}s` } as CSSProperties}
            />
          ),
        )}
      </svg>
    </div>
  );
}
