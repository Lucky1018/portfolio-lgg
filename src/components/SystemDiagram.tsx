import type { Zone } from "@/data/cv";
import type { Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";

// ============================================================
//  Schéma d'architecture hexagonale (Ports & Adapters).
//  Trois mises en page :
//   - wide  : grand écran, adaptateurs à gauche (entrants) et à droite (sortants) ;
//   - tall  : mobile, adaptateurs en haut (entrants) et en bas (sortants) ;
//   - hero  : version épurée pour l'accueil, avec quelques annotations.
//  Les éléments portent des attributs data-sd-* que les composants parents
//  animent avec GSAP ; chaque groupe porte une « zone » (voir data/cv.ts)
//  pour la mise en évidence interactive.
// ============================================================

type Variant = "wide" | "tall" | "hero";

type Adapter = { zone: Zone; title: string; short?: string; sub: string; inbound: boolean };

const ADAPTERS: Adapter[] = [
  { zone: "web", title: "Interface web", sub: "JSF, PrimeFaces", inbound: true },
  { zone: "api", title: "API REST", sub: "Spring Web", inbound: true },
  { zone: "identity", title: "Identité", sub: "Keycloak, OAuth2, JWT", inbound: true },
  { zone: "data", title: "Base de données", short: "Données", sub: "PostgreSQL, Oracle", inbound: false },
  { zone: "notify", title: "Notifications", sub: "SMS, e-mail", inbound: false },
  { zone: "external", title: "Systèmes externes", short: "Externes", sub: "Partenaires, API tierces", inbound: false },
];

// Arrondi à 0,01 : les fonctions trigonométriques peuvent différer au dernier
// chiffre entre Node (rendu serveur) et le navigateur (hydratation).
const r2 = (n: number) => Math.round(n * 100) / 100;
const rad = (d: number) => (Math.PI / 180) * d;

/** Sommets d'un hexagone ; `flat` = côtés plats en haut et en bas. */
function hex(cx: number, cy: number, R: number, flat: boolean) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = rad(60 * i + (flat ? 0 : -90));
    return `${r2(cx + R * Math.cos(a))},${r2(cy + R * Math.sin(a))}`;
  }).join(" ");
}

/** Point où un rayon issu du centre coupe l'hexagone (port). */
function onHex(cx: number, cy: number, R: number, flat: boolean, deg: number) {
  const apothem = R * Math.cos(rad(30));
  const offset = flat ? 30 : 0; // angle des normales aux côtés
  const rel = (((deg - offset) % 60) + 60) % 60;
  const d = apothem / Math.cos(rad(rel > 30 ? rel - 60 : rel));
  return { x: r2(cx + d * Math.cos(rad(deg))), y: r2(cy + d * Math.sin(rad(deg))) };
}

type Geo = {
  w: number;
  h: number;
  cx: number;
  cy: number;
  core: number;
  ring: number;
  flat: boolean;
  boxW: number;
  boxH: number;
  nodes: { a: Adapter; x: number; y: number; port: { x: number; y: number }; end: { x: number; y: number } }[];
};

function geometry(variant: Variant): Geo {
  if (variant === "wide") {
    const g = { w: 820, h: 560, cx: 410, cy: 280, core: 96, ring: 150, flat: true, boxW: 164, boxH: 58 };
    const angles = [210, 180, 150, 330, 0, 30];
    const R = 292;
    return {
      ...g,
      nodes: ADAPTERS.map((a, i) => {
        const deg = angles[i];
        const x = r2(g.cx + R * Math.cos(rad(deg)));
        const y = r2(g.cy + R * Math.sin(rad(deg)));
        const port = onHex(g.cx, g.cy, g.ring, true, deg);
        // Le trait s'arrête sur le bord intérieur de la boîte
        const end = { x: a.inbound ? r2(x + g.boxW / 2) : r2(x - g.boxW / 2), y };
        return { a, x, y, port, end };
      }),
    };
  }
  // tall et hero : adaptateurs entrants en haut, sortants en bas
  const compact = variant === "hero";
  const g = compact
    ? { w: 360, h: 520, cx: 180, cy: 260, core: 60, ring: 98, flat: false, boxW: 96, boxH: 54 }
    : { w: 360, h: 620, cx: 180, cy: 310, core: 70, ring: 112, flat: false, boxW: 104, boxH: 62 };
  const xs = [62, 180, 298];
  const angles = [-130, -90, -50, 130, 90, 50];
  return {
    ...g,
    nodes: ADAPTERS.map((a, i) => {
      const x = xs[i % 3];
      const y = a.inbound ? (compact ? 48 : 56) : g.h - (compact ? 48 : 56);
      const port = onHex(g.cx, g.cy, g.ring, false, angles[i]);
      const end = { x, y: a.inbound ? r2(y + g.boxH / 2) : r2(y - g.boxH / 2) };
      return { a, x, y, port, end };
    }),
  };
}

export function SystemDiagram({
  lang,
  variant,
  focus,
  title,
  className,
}: {
  lang: Locale;
  variant: Variant;
  /** Zones mises en évidence ; null = tout le schéma. */
  focus?: Zone[] | null;
  /** Titre accessible ; sans titre le schéma est décoratif (aria-hidden). */
  title?: string;
  className?: string;
}) {
  const t = getUi(lang).diagram;
  const g = geometry(variant);
  const label = (a: Adapter) => {
    const tr = t.adapters[a.zone];
    return {
      title: tr?.title ?? a.title,
      short: tr?.short ?? tr?.title ?? a.short ?? a.title,
      sub: a.zone === "notify" ? t.notifySub : (tr?.sub ?? a.sub),
    };
  };
  const text = variant !== "hero";
  const hero = variant === "hero";
  const on = (z: Zone) => (focus ? focus.includes(z) : true);
  const coreOn = on("core");
  const portsOn = on("ports");
  const titleId = `sd-${variant}-title`;
  const descId = `sd-${variant}-desc`;

  return (
    <svg
      viewBox={`0 0 ${g.w} ${g.h}`}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-labelledby={title ? `${titleId} ${descId}` : undefined}
      data-focus={focus ? "" : undefined}
    >
      {title && (
        <>
          <title id={titleId}>{title}</title>
          <desc id={descId}>{t.desc}</desc>
        </>
      )}

      {/* Cadre de livraison (zone « frame ») */}
      {!hero && (
      <g className="sd-zone" data-on={String(on("frame"))}>
        <rect
          data-sd-fade
          x="1"
          y="1"
          width={g.w - 2}
          height={g.h - 2}
          rx="10"
          fill="none"
          className="sd-ring"
          strokeWidth="1"
          strokeDasharray="2 6"
        />
        {text && variant === "wide" && (
          <text data-sd-fade x={g.w - 16} y={g.h - 16} textAnchor="end" className="sd-sub font-mono text-[11px]">
            {t.delivery}
          </text>
        )}
      </g>
      )}

      {/* Libellés de colonnes */}
      {text && variant === "wide" && (
        <g data-sd-fade className="sd-sub font-mono text-[11px]">
          <text x="38" y="40">{t.inbound}</text>
          <text x={g.w - 38} y="40" textAnchor="end">
            {t.outbound}
          </text>
        </g>
      )}

      {/* Connexions adaptateur ↔ port */}
      {g.nodes.map((n) => (
        <g key={`l-${n.a.zone}`} className="sd-zone" data-on={String(on(n.a.zone))}>
          <line
            data-sd-draw
            x1={n.port.x}
            y1={n.port.y}
            x2={n.end.x}
            y2={n.end.y}
            className="sd-line"
            strokeWidth="1.25"
          />
        </g>
      ))}

      {/* Anneau des ports */}
      <g className="sd-zone" data-on={String(portsOn)}>
        <polygon
          data-sd-ring
          points={hex(g.cx, g.cy, g.ring, g.flat)}
          fill="none"
          className="sd-ring"
          strokeWidth="1"
          strokeDasharray="5 6"
        />
        {g.nodes.map((n) => (
          <rect
            key={`p-${n.a.zone}`}
            data-sd-fade
            x={n.port.x - 4}
            y={n.port.y - 4}
            width="8"
            height="8"
            className="sd-box"
            strokeWidth="1.25"
          />
        ))}
        {text && variant === "wide" && (
          <g data-sd-fade className="sd-sub font-mono text-[11px]">
            <text x={g.cx} y={r2(g.cy + g.ring * 0.866 + 22)} textAnchor="middle">
              {t.ports}
            </text>
          </g>
        )}
      </g>

      {/* Cœur : le domaine métier */}
      <g className="sd-zone" data-on={String(coreOn)}>
        <polygon data-sd-core points={hex(g.cx, g.cy, g.core, g.flat)} className="sd-core" strokeWidth="1.5" />
        {text && (
          <g data-sd-fade textAnchor="middle">
            <text
              x={g.cx}
              y={g.cy - 4}
              className={`sd-text font-display font-semibold ${variant === "tall" ? "text-[15px]" : "text-[20px]"}`}
            >
              {t.core}
            </text>
            <text x={g.cx} y={g.cy + 18} className="sd-sub font-mono text-[11px]">
              {variant === "tall" ? t.useCasesShort : t.useCases}
            </text>
          </g>
        )}
      </g>

      {/* Annotations de l'accueil */}
      {hero && (
        <g data-sd-fade className="sd-sub font-mono text-[11px]">
          <text x={g.cx} y={g.cy + 4} textAnchor="middle" className="sd-text">
            {t.coreShort}
          </text>
          <text x={g.cx + g.ring + 8} y={g.cy + 4}>
            {t.portsShort}
          </text>
          <text x={g.cx} y="12" textAnchor="middle">
            {t.inbound}
          </text>
          <text x={g.cx} y={g.h - 2} textAnchor="middle">
            {t.outbound}
          </text>
        </g>
      )}

      {/* Paquets qui circulent (animés par le parent) */}
      {g.nodes.map((n) => {
        const from = n.a.inbound ? n.end : n.port;
        const to = n.a.inbound ? n.port : n.end;
        return (
          <g key={`k-${n.a.zone}`} className="sd-zone" data-on={String(on(n.a.zone))}>
          <circle
            data-sd-packet
            data-x1={from.x}
            data-y1={from.y}
            data-x2={to.x}
            data-y2={to.y}
            cx={from.x}
            cy={from.y}
            r="3"
            className="sd-packet"
            opacity="0"
          />
          </g>
        );
      })}

      {/* Adaptateurs */}
      {g.nodes.map((n) => (
        <g key={`b-${n.a.zone}`} className="sd-zone" data-on={String(on(n.a.zone))}>
          <g data-sd-box style={{ transformOrigin: `${n.x}px ${n.y}px` }}>
            <rect
              x={n.x - g.boxW / 2}
              y={n.y - g.boxH / 2}
              width={g.boxW}
              height={g.boxH}
              rx="6"
              className="sd-box"
              strokeWidth="1.25"
            />
            {hero && (
              <path
                d={`M${n.x - 30} ${n.y - 6}h44M${n.x - 30} ${n.y + 7}h28`}
                className="sd-ring"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            )}
            {text && (
              <>
                <text
                  x={n.x}
                  y={n.y - (variant === "tall" ? 4 : 3)}
                  textAnchor="middle"
                  className={`sd-text font-display font-semibold ${variant === "tall" ? "text-[13px]" : "text-[15px]"}`}
                >
                  {variant === "tall" ? label(n.a).short : label(n.a).title}
                </text>
                {variant === "wide" && (
                  <text x={n.x} y={n.y + 16} textAnchor="middle" className="sd-sub font-mono text-[10.5px]">
                    {label(n.a).sub}
                  </text>
                )}
                {variant === "tall" && (
                  <text x={n.x} y={n.y + 14} textAnchor="middle" className="sd-sub font-mono text-[10px]">
                    {n.a.inbound ? t.inboundShort : t.outboundShort}
                  </text>
                )}
              </>
            )}
          </g>
        </g>
      ))}
    </svg>
  );
}

export const DIAGRAM_ADAPTERS = ADAPTERS;
