import type { ReactNode } from "react";
import type { Project } from "@/data/cv";
import type { Locale } from "@/i18n/config";
import { getUi, type Ui } from "@/i18n/ui";

type Fig = Ui["figure"];

// ============================================================
//  Illustrations originales des projets, dessinées comme des plans annotés.
//  Aucune capture d'écran ni donnée réelle (projets souvent confidentiels) :
//  les montants et libellés sont génériques.
//  Les flux en pointillés (.fig-flow) avancent doucement, sauf avec
//  « réduire les animations ».
// ============================================================

const C = {
  line: "var(--strong)",
  soft: "var(--rule)",
  panel: "var(--panel)",
  canvas: "var(--canvas)",
  copper: "var(--copper)",
  muted: "var(--muted)",
  fg: "var(--fg)",
};

/** Annotation technique (monospace, discrète). */
function Note({ x, y, children, anchor = "start" }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fill={C.muted} className="font-mono" fontSize="7.5">
      {children}
    </text>
  );
}

/** Lignes de texte factices (barres arrondies). */
function Lines({ x, y, widths, gap = 9, h = 3, color = C.line }: { x: number; y: number; widths: number[]; gap?: number; h?: number; color?: string }) {
  return (
    <>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height={h} rx={h / 2} fill={color} />
      ))}
    </>
  );
}

/** Flux animé avec pointe de flèche. */
function Flow({ d, arrow }: { d: string; arrow?: string }) {
  return (
    <>
      <path d={d} fill="none" stroke={C.copper} strokeWidth="1.25" className="fig-flow" />
      {arrow && <path d={arrow} fill="none" stroke={C.copper} strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />}
    </>
  );
}

function Bank({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 18 L30 2 L60 18 Z" fill={C.panel} stroke={C.line} strokeWidth="1.25" strokeLinejoin="round" />
      {[8, 20, 32, 44].map((cx) => (
        <rect key={cx} x={cx} y="22" width="8" height="24" fill={C.canvas} stroke={C.line} strokeWidth="1.1" />
      ))}
      <rect x="-2" y="48" width="64" height="6" rx="1" fill={C.panel} stroke={C.line} strokeWidth="1.1" />
    </g>
  );
}

function Phone({ x, y, w = 78, h = 150, children }: { x: number; y: number; w?: number; h?: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="12" fill={C.canvas} stroke={C.line} strokeWidth="1.4" />
      <rect x={x + w / 2 - 12} y={y + 7} width="24" height="4" rx="2" fill={C.line} />
      {children}
    </g>
  );
}

function Browser({ children, title }: { children: ReactNode; title: string }) {
  return (
    <g>
      <rect x="36" y="26" width="328" height="208" rx="8" fill={C.canvas} stroke={C.line} strokeWidth="1.4" />
      <path d="M36 50h328" stroke={C.line} strokeWidth="1.2" />
      {[50, 62, 74].map((cx) => (
        <circle key={cx} cx={cx} cy="38" r="3.5" fill={C.line} />
      ))}
      <rect x="120" y="32" width="160" height="12" rx="6" fill={C.panel} stroke={C.soft} />
      <Note x={200} y={41} anchor="middle">
        {title}
      </Note>
      {children}
    </g>
  );
}

// ---------- Paiement : carte → téléphone → banque / commerçant ----------
function Payment({ t }: { t: Fig }) {
  return (
    <>
      {/* Carte */}
      <g>
        <rect x="26" y="82" width="104" height="66" rx="8" fill={C.panel} stroke={C.line} strokeWidth="1.4" />
        <rect x="38" y="98" width="18" height="13" rx="2.5" fill="none" stroke={C.copper} strokeWidth="1.3" />
        <path d="M43 98v13M51 98v13M38 104.5h18" stroke={C.copper} strokeWidth="0.8" />
        <path d="M112 96a7 7 0 0 1 0 11M117 92a13 13 0 0 1 0 19" fill="none" stroke={C.muted} strokeWidth="1.2" strokeLinecap="round" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={38 + i * 19} y="124" width="14" height="3" rx="1.5" fill={C.line} />
        ))}
        <rect x="38" y="134" width="40" height="3" rx="1.5" fill={C.soft} />
        <Note x={26} y={164}>
          {t.card}
        </Note>
      </g>

      <Flow d="M134 115H160" arrow="M156 111l4 4-4 4" />

      {/* Téléphone : écran de paiement */}
      <Phone x={164} y={36} w={84} h={172}>
        <circle cx="206" cy="84" r="17" fill="none" stroke={C.copper} strokeWidth="1.5" />
        <path d="M198 84l5.5 5.5 10-11" fill="none" stroke={C.copper} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <text x="206" y="122" textAnchor="middle" fill={C.fg} className="font-display" fontSize="13" fontWeight="600">
          {t.amount}
        </text>
        <rect x="186" y="130" width="40" height="3" rx="1.5" fill={C.soft} />
        <rect x="178" y="146" width="56" height="3" rx="1.5" fill={C.line} />
        <rect x="178" y="154" width="40" height="3" rx="1.5" fill={C.soft} />
        <rect x="176" y="174" width="60" height="18" rx="5" fill={C.copper} />
        <text x="206" y="186" textAnchor="middle" fill="var(--on-copper)" fontSize="8" fontWeight="600">
          {t.pay}
        </text>
      </Phone>

      {/* Vers la banque et le commerçant */}
      <Flow d="M252 92H300" arrow="M296 88l4 4-4 4" />
      <Note x={256} y={84}>{t.authorization}</Note>
      <Flow d="M252 160H300" arrow="M296 156l4 4-4 4" />
      <Note x={256} y={152}>{t.settlement}</Note>

      <Bank x={308} y={62} />
      <Note x={338} y={130} anchor="middle">
        {t.bank}
      </Note>

      {/* Commerçant */}
      <g>
        <path d="M308 150h60l-5 14h-50z" fill={C.panel} stroke={C.line} strokeWidth="1.25" strokeLinejoin="round" />
        {[318, 330, 342, 354].map((x) => (
          <path key={x} d={`M${x} 150l-2 14`} stroke={C.line} strokeWidth="1" />
        ))}
        <rect x="313" y="164" width="50" height="30" fill={C.canvas} stroke={C.line} strokeWidth="1.25" />
        <rect x="333" y="174" width="12" height="20" fill={C.panel} stroke={C.line} strokeWidth="1" />
        <Note x={338} y={208} anchor="middle">
          {t.merchant}
        </Note>
      </g>
      <circle cx="206" cy="84" r="23" fill="none" stroke={C.copper} strokeWidth="1" className="fig-glow" opacity="0.6" />
    </>
  );
}

// ---------- Titres du Trésor : certificat + courbe de taux ----------
function Treasury({ t }: { t: Fig }) {
  return (
    <>
      <g>
        <rect x="30" y="34" width="150" height="190" rx="6" fill={C.panel} stroke={C.line} strokeWidth="1.4" />
        <rect x="40" y="44" width="130" height="170" rx="3" fill="none" stroke={C.line} strokeWidth="0.8" strokeDasharray="2 3" />
        <rect x="62" y="58" width="86" height="6" rx="3" fill={C.fg} opacity="0.75" />
        <rect x="76" y="70" width="58" height="3" rx="1.5" fill={C.line} />
        <Lines x={52} y={88} widths={[106, 92, 100, 70]} gap={8} />
        {/* Coupons détachables */}
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={50 + i * 28} y="136" width="24" height="26" rx="2" fill={C.canvas} stroke={i === 0 ? C.copper : C.line} strokeWidth="1" strokeDasharray={i === 0 ? undefined : "2 2"} />
            <rect x={55 + i * 28} y="146" width="14" height="3" rx="1.5" fill={i === 0 ? C.copper : C.soft} />
          </g>
        ))}
        <circle cx="146" cy="192" r="14" fill="none" stroke={C.copper} strokeWidth="1.3" />
        <circle cx="146" cy="192" r="9" fill="none" stroke={C.copper} strokeWidth="0.8" strokeDasharray="2 2" />
        <rect x="52" y="186" width="56" height="3" rx="1.5" fill={C.line} />
        <rect x="52" y="194" width="40" height="3" rx="1.5" fill={C.soft} />
        <Note x={30} y={238}>
          {t.bond}
        </Note>
      </g>

      {/* Courbe des taux */}
      <g>
        {[70, 105, 140, 175].map((y) => (
          <path key={y} d={`M214 ${y}H372`} stroke={C.soft} strokeWidth="1" />
        ))}
        <path d="M214 44V206H372" fill="none" stroke={C.line} strokeWidth="1.3" />
        <path d="M218 190C246 150 270 120 300 104S352 84 370 80" fill="none" stroke={C.copper} strokeWidth="2" strokeLinecap="round" />
        {[
          [218, 190],
          [252, 142],
          [300, 104],
          [370, 80],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="3.2" fill={C.canvas} stroke={C.copper} strokeWidth="1.5" />
        ))}
        {t.maturities.map((m, i) => (
          <Note key={m} x={218 + i * 50} y={218} anchor="middle">
            {m}
          </Note>
        ))}
        <Note x={214} y={36}>
          {t.rate}
        </Note>
        <circle cx="300" cy="104" r="8" fill="none" stroke={C.copper} strokeWidth="1" className="fig-glow" />
      </g>
    </>
  );
}

// ---------- SMS Banking : client ↔ téléphone ↔ banque ----------
function Sms({ t }: { t: Fig }) {
  return (
    <>
      {/* Client */}
      <g>
        <circle cx="62" cy="106" r="14" fill={C.panel} stroke={C.line} strokeWidth="1.3" />
        <path d="M36 152a26 26 0 0 1 52 0" fill={C.panel} stroke={C.line} strokeWidth="1.3" />
        <Note x={62} y={172} anchor="middle">
          {t.client}
        </Note>
      </g>

      <Phone x={140} y={30} w={104} h={200}>
        {/* Requête */}
        <rect x="186" y="58" width="48" height="18" rx="8" fill={C.copper} />
        <text x="210" y="70" textAnchor="middle" fill="var(--on-copper)" className="font-mono" fontSize="7.5" fontWeight="600">
          {t.balance}
        </text>
        {/* Réponse */}
        <rect x="150" y="84" width="78" height="40" rx="8" fill={C.panel} stroke={C.soft} />
        <rect x="158" y="93" width="44" height="3" rx="1.5" fill={C.line} />
        <text x="158" y="112" fill={C.fg} className="font-display" fontSize="11" fontWeight="600">
          {t.balanceAmount}
        </text>
        <rect x="194" y="132" width="40" height="18" rx="8" fill={C.copper} />
        <text x="214" y="144" textAnchor="middle" fill="var(--on-copper)" className="font-mono" fontSize="7.5" fontWeight="600">
          {t.history}
        </text>
        <rect x="150" y="158" width="70" height="46" rx="8" fill={C.panel} stroke={C.soft} />
        <Lines x={158} y={167} widths={[50, 40, 54, 34]} gap={8} />
      </Phone>

      <Flow d="M92 118H134" arrow="M130 114l4 4-4 4" />

      {/* Réseau vers la banque */}
      <path d="M252 100a12 12 0 0 1 0 16M258 94a20 20 0 0 1 0 28" fill="none" stroke={C.muted} strokeWidth="1.2" strokeLinecap="round" />
      <Flow d="M268 108H300" arrow="M296 104l4 4-4 4" />
      <Note x={270} y={98}>{t.request}</Note>
      <Flow d="M300 150H268" arrow="M272 146l-4 4 4 4" />
      <Note x={270} y={166}>{t.response}</Note>
      <Bank x={312} y={98} s={0.9} />
      <Note x={339} y={164} anchor="middle">
        BDT Online
      </Note>
    </>
  );
}

// ---------- Notation de crédit : critères + jauge + décision ----------
function Score({ t }: { t: Fig }) {
  const rows = [
    { label: t.criteria[0], w: 92 },
    { label: t.criteria[1], w: 70 },
    { label: t.criteria[2], w: 104, on: true },
    { label: t.criteria[3], w: 48 },
  ];
  return (
    <>
      <rect x="28" y="40" width="168" height="180" rx="8" fill={C.panel} stroke={C.line} strokeWidth="1.3" />
      <rect x="42" y="54" width="70" height="5" rx="2.5" fill={C.fg} opacity="0.7" />
      {rows.map((r, i) => (
        <g key={r.label}>
          <Note x={42} y={88 + i * 34}>
            {r.label}
          </Note>
          <rect x="42" y={94 + i * 34} width="136" height="7" rx="3.5" fill={C.canvas} stroke={C.soft} />
          <rect x="42" y={94 + i * 34} width={r.w} height="7" rx="3.5" fill={r.on ? C.copper : C.line} />
        </g>
      ))}

      <Flow d="M200 130H220" arrow="M216 126l4 4-4 4" />

      {/* Jauge (points précalculés) */}
      <path d="M236 172A70 70 0 0 1 376 172" fill="none" stroke={C.soft} strokeWidth="12" strokeLinecap="round" />
      <path d="M236 172A70 70 0 0 1 346 114.65" fill="none" stroke={C.copper} strokeWidth="12" strokeLinecap="round" />
      {[
        [236, 172, 228, 172],
        [255.1, 123.5, 249.3, 118.3],
        [306, 102, 306, 94],
        [356.9, 123.5, 362.7, 118.3],
        [376, 172, 384, 172],
      ].map(([x1, y1, x2, y2], i) => (
        <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke={C.muted} strokeWidth="1" />
      ))}
      <path d="M306 172L340 132" stroke={C.fg} strokeWidth="2" strokeLinecap="round" />
      <circle cx="306" cy="172" r="5" fill={C.fg} />
      <text x="306" y="198" textAnchor="middle" fill={C.fg} className="font-display" fontSize="15" fontWeight="600">
        742
      </text>
      <rect x="276" y="208" width="60" height="18" rx="9" fill="none" stroke={C.copper} strokeWidth="1.2" />
      <text x="306" y="220" textAnchor="middle" fill={C.copper} className="font-mono" fontSize="7.5">
        {t.eligible}
      </text>
    </>
  );
}

// ---------- Notifications : composer → répartiteur → canaux → destinataires ----------
function Notify({ t }: { t: Fig }) {
  return (
    <>
      <g>
        <rect x="24" y="66" width="104" height="128" rx="8" fill={C.panel} stroke={C.line} strokeWidth="1.3" />
        <rect x="36" y="80" width="54" height="5" rx="2.5" fill={C.fg} opacity="0.7" />
        <rect x="36" y="94" width="80" height="44" rx="4" fill={C.canvas} stroke={C.soft} />
        <Lines x={44} y={102} widths={[60, 52, 64, 30]} gap={8} />
        <rect x="36" y="146" width="36" height="12" rx="6" fill={C.canvas} stroke={C.soft} />
        <rect x="76" y="146" width="40" height="12" rx="6" fill={C.canvas} stroke={C.soft} />
        <rect x="36" y="168" width="80" height="16" rx="5" fill={C.copper} />
        <text x="76" y="179" textAnchor="middle" fill="var(--on-copper)" fontSize="7.5" fontWeight="600">
          {t.send}
        </text>
        <Note x={24} y={208}>
          {t.campaign}
        </Note>
      </g>

      <Flow d="M132 130H162" arrow="M158 126l4 4-4 4" />

      {/* Répartiteur */}
      <rect x="166" y="104" width="52" height="52" rx="10" fill={C.canvas} stroke={C.copper} strokeWidth="1.4" />
      <path d="M180 130h24M192 118v24M184 122l16 16M200 122l-16 16" stroke={C.copper} strokeWidth="1.1" strokeLinecap="round" />
      <Note x={192} y={172} anchor="middle">
        {t.queue}
      </Note>

      {/* Canaux */}
      <Flow d="M222 118C240 118 240 84 258 84" />
      <Flow d="M222 142C240 142 240 176 258 176" />
      <g>
        <rect x="262" y="66" width="44" height="34" rx="4" fill={C.panel} stroke={C.line} strokeWidth="1.3" />
        <path d="M262 70l22 16 22-16" fill="none" stroke={C.line} strokeWidth="1.2" strokeLinejoin="round" />
        <Note x={284} y={114} anchor="middle">
          {t.email}
        </Note>
      </g>
      <g>
        <path d="M262 160h44v26h-30l-8 8v-8h-6z" fill={C.panel} stroke={C.line} strokeWidth="1.3" strokeLinejoin="round" />
        <Lines x={270} y={168} widths={[28, 20]} gap={7} />
        <Note x={284} y={208} anchor="middle">
          {t.sms}
        </Note>
      </g>

      {/* Destinataires */}
      {[60, 84, 108, 152, 176, 200].map((y, i) => (
        <g key={y}>
          <path d={`M310 ${i < 3 ? 83 : 175}L340 ${y}`} stroke={C.soft} strokeWidth="1" />
          <circle cx="348" cy={y} r="7" fill={C.canvas} stroke={i === 1 || i === 4 ? C.copper : C.line} strokeWidth="1.2" />
          <rect x="360" y={y - 1.5} width="18" height="3" rx="1.5" fill={C.soft} />
        </g>
      ))}
    </>
  );
}

// ---------- Gestion de projet : planning + tableau ----------
function Board({ t }: { t: Fig }) {
  const bars = [
    { x: 92, w: 70 },
    { x: 140, w: 96, on: true },
    { x: 210, w: 60 },
    { x: 250, w: 90 },
  ];
  return (
    <>
      <rect x="26" y="26" width="348" height="104" rx="8" fill={C.panel} stroke={C.line} strokeWidth="1.3" />
      {[92, 152, 212, 272, 332].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 40V122`} stroke={C.soft} strokeWidth="1" />
          <Note x={x + 4} y={38}>
            {`${t.sprint}${i + 1}`}
          </Note>
        </g>
      ))}
      {bars.map((b, i) => (
        <g key={i}>
          <rect x="38" y={50 + i * 18} width="40" height="3" rx="1.5" fill={C.line} />
          <rect x={b.x} y={46 + i * 18} width={b.w} height="10" rx="5" fill={b.on ? C.copper : C.canvas} stroke={b.on ? "none" : C.line} strokeWidth="1.1" />
        </g>
      ))}
      <path d="M232 42V124" stroke={C.copper} strokeWidth="1.2" className="fig-flow" />
      <Note x={236} y={124}>
        {t.today}
      </Note>

      {t.columns.map((col, c) => (
        <g key={col}>
          <rect x={26 + c * 118} y="142" width="110" height="92" rx="6" fill={C.canvas} stroke={C.line} strokeWidth="1.2" />
          <Note x={36 + c * 118} y={156}>
            {col}
          </Note>
          {Array.from({ length: c === 1 ? 2 : 3 }, (_, i) => (
            <g key={i}>
              <rect
                x={34 + c * 118}
                y={164 + i * 22}
                width="94"
                height="17"
                rx="3"
                fill={C.panel}
                stroke={c === 1 && i === 0 ? C.copper : C.soft}
              />
              <rect x={40 + c * 118} y={171 + i * 22} width={30 + ((i * 23 + c * 11) % 40)} height="3" rx="1.5" fill={C.line} />
            </g>
          ))}
        </g>
      ))}
    </>
  );
}

// ---------- Points de vente : boutique → caisse mobile → ticket ----------
function Pos({ t }: { t: Fig }) {
  return (
    <>
      <g>
        <path d="M30 92h76l-6 16H36z" fill={C.panel} stroke={C.line} strokeWidth="1.25" strokeLinejoin="round" />
        {[45, 60, 75, 90].map((x) => (
          <path key={x} d={`M${x} 92l-2 16`} stroke={C.line} strokeWidth="1" />
        ))}
        <rect x="36" y="108" width="64" height="48" fill={C.canvas} stroke={C.line} strokeWidth="1.25" />
        <rect x="44" y="116" width="22" height="18" fill={C.panel} stroke={C.soft} />
        <rect x="72" y="122" width="20" height="34" fill={C.panel} stroke={C.line} />
        <Note x={68} y={172} anchor="middle">
          {t.pointOfSale}
        </Note>
      </g>

      <Flow d="M108 130H140" arrow="M136 126l4 4-4 4" />

      <Phone x={146} y={30} w={100} h={200}>
        <rect x="156" y="48" width="50" height="4" rx="2" fill={C.fg} opacity="0.7" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect x={156 + (i % 3) * 28} y={60 + Math.floor(i / 3) * 34} width="24" height="28" rx="4" fill={i === 1 ? "color-mix(in oklab, var(--copper) 18%, transparent)" : C.panel} stroke={i === 1 ? C.copper : C.soft} />
            <rect x={160 + (i % 3) * 28} y={80 + Math.floor(i / 3) * 34} width="14" height="3" rx="1.5" fill={C.line} />
          </g>
        ))}
        <path d="M156 138H236" stroke={C.soft} />
        <rect x="156" y="146" width="30" height="3" rx="1.5" fill={C.line} />
        <text x="236" y="152" textAnchor="end" fill={C.fg} className="font-display" fontSize="11" fontWeight="600">
          {t.total}
        </text>
        <rect x="156" y="164" width="80" height="20" rx="5" fill={C.copper} />
        <text x="196" y="177" textAnchor="middle" fill="var(--on-copper)" fontSize="8" fontWeight="600">
          {t.checkout}
        </text>
        <rect x="156" y="192" width="80" height="16" rx="5" fill="none" stroke={C.soft} />
        <rect x="178" y="198" width="36" height="3" rx="1.5" fill={C.line} />
      </Phone>

      <Flow d="M250 130H280" arrow="M276 126l4 4-4 4" />

      {/* Ticket */}
      <path
        d="M288 54h80v150l-6.67 6-6.67-6-6.67 6-6.67-6-6.67 6-6.67-6-6.67 6-6.67-6-6.67 6-6.67-6-6.67 6-6.67-6z"
        fill={C.canvas}
        stroke={C.line}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <rect x="306" y="66" width="44" height="4" rx="2" fill={C.fg} opacity="0.7" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="298" y={84 + i * 12} width={30 + ((i * 13) % 20)} height="3" rx="1.5" fill={C.line} />
          <rect x="346" y={84 + i * 12} width="14" height="3" rx="1.5" fill={C.line} />
        </g>
      ))}
      <path d="M298 138H360" stroke={C.soft} strokeDasharray="2 2" />
      <rect x="298" y="146" width="24" height="4" rx="2" fill={C.fg} opacity="0.7" />
      <rect x="340" y="146" width="20" height="4" rx="2" fill={C.copper} />
      {[0, 2, 3, 5, 7, 8, 10, 12, 13, 15, 17, 19, 20, 22].map((i) => (
        <rect key={i} x={302 + i * 2.4} y="164" width={i % 3 ? 1.2 : 2} height="20" fill={C.line} />
      ))}
      <Note x={328} y={228} anchor="middle">
        {t.receipt}
      </Note>
    </>
  );
}

// ---------- Site web : énergie ----------
function Energy() {
  return (
    <Browser title="Hertys Energies">
      <rect x="52" y="66" width="70" height="5" rx="2.5" fill={C.fg} opacity="0.75" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={236 + i * 30} y="66" width="22" height="3" rx="1.5" fill={C.line} />
      ))}
      <rect x="52" y="90" width="128" height="9" rx="4.5" fill={C.fg} opacity="0.85" />
      <rect x="52" y="105" width="100" height="9" rx="4.5" fill={C.fg} opacity="0.85" />
      <Lines x={52} y={124} widths={[120, 96]} gap={8} />
      <rect x="52" y="146" width="60" height="16" rx="4" fill={C.copper} />

      {/* Soleil et panneaux */}
      <circle cx="318" cy="94" r="13" fill="none" stroke={C.copper} strokeWidth="1.4" />
      {[
        [318, 74, 318, 68],
        [332.1, 79.9, 336.4, 75.6],
        [338, 94, 344, 94],
        [303.9, 79.9, 299.6, 75.6],
        [298, 94, 292, 94],
      ].map(([x1, y1, x2, y2], i) => (
        <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke={C.copper} strokeWidth="1.4" strokeLinecap="round" />
      ))}
      <path d="M214 160l20-40h110l-20 40z" fill={C.panel} stroke={C.line} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M241.5 120l-20 40M269 120l-20 40M296.5 120l-20 40M224 140h110" stroke={C.line} strokeWidth="1" />
      <path d="M268 160v14M252 174h32" stroke={C.line} strokeWidth="1.3" strokeLinecap="round" />
      <path d="M318 112L300 132" stroke={C.copper} strokeWidth="1" className="fig-flow" />

      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={52 + i * 104} y="186" width="92" height="36" rx="4" fill={C.panel} stroke={C.soft} />
          <rect x={60 + i * 104} y="194" width="10" height="10" rx="2" fill={i === 0 ? C.copper : C.line} />
          <rect x={76 + i * 104} y="196" width="44" height="3" rx="1.5" fill={C.line} />
          <rect x={60 + i * 104} y="210" width="60" height="3" rx="1.5" fill={C.soft} />
        </g>
      ))}
    </Browser>
  );
}

// ---------- Site web : filières hévéa et palmier ----------
function Agri() {
  return (
    <Browser title="conseilheveapalmier.ci">
      <rect x="52" y="66" width="80" height="5" rx="2.5" fill={C.fg} opacity="0.75" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={236 + i * 30} y="66" width="22" height="3" rx="1.5" fill={C.line} />
      ))}

      {/* Bandeau illustré */}
      <rect x="52" y="82" width="296" height="96" rx="6" fill={C.panel} stroke={C.soft} />
      {/* Palmier */}
      <path d="M268 176C270 150 272 130 276 112" fill="none" stroke={C.line} strokeWidth="2" strokeLinecap="round" />
      {[
        "M276 112C262 100 248 102 238 110",
        "M276 112C266 94 268 86 276 82",
        "M276 112C290 96 304 96 314 104",
        "M276 112C292 110 302 118 306 128",
        "M276 112C262 114 254 122 252 132",
      ].map((d) => (
        <path key={d} d={d} fill="none" stroke={C.copper} strokeWidth="1.6" strokeLinecap="round" />
      ))}
      {/* Hévéa et goutte de latex */}
      <path d="M326 176V120" stroke={C.line} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M316 136l10 6 10-6" fill="none" stroke={C.line} strokeWidth="1.2" />
      <path d="M326 146c-3 4-5 7-5 9a5 5 0 0 0 10 0c0-2-2-5-5-9z" fill="none" stroke={C.copper} strokeWidth="1.3" className="fig-glow" />
      <ellipse cx="326" cy="116" rx="18" ry="12" fill="none" stroke={C.line} strokeWidth="1.2" />

      <rect x="66" y="100" width="120" height="9" rx="4.5" fill={C.fg} opacity="0.85" />
      <rect x="66" y="115" width="90" height="9" rx="4.5" fill={C.fg} opacity="0.85" />
      <Lines x={66} y={134} widths={[110, 84]} gap={8} />
      <rect x="66" y="154" width="56" height="14" rx="4" fill={C.copper} />

      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={52 + i * 76} y="190" width="68" height="32" rx="4" fill={C.canvas} stroke={C.soft} />
          <rect x={60 + i * 76} y="198" width="30" height="3" rx="1.5" fill={C.line} />
          <rect x={60 + i * 76} y="208" width="44" height="3" rx="1.5" fill={C.soft} />
        </g>
      ))}
    </Browser>
  );
}

// ---------- Banque digitale : canaux → proxy de services → système bancaire ----------
function Proxy({ t }: { t: Fig }) {
  return (
    <>
      {/* Canaux */}
      <g>
        <rect x="22" y="58" width="76" height="50" rx="6" fill={C.panel} stroke={C.line} strokeWidth="1.3" />
        <path d="M22 70h76" stroke={C.line} strokeWidth="1.1" />
        <Lines x={32} y={80} widths={[44, 56, 30]} gap={8} />
        <Note x={60} y={122} anchor="middle">
          {t.web}
        </Note>
      </g>
      <Phone x={40} y={136} w={42} h={74}>
        <Lines x={48} y={156} widths={[26, 20, 24]} gap={9} />
        <rect x="48" y="186" width="26" height="9" rx="4.5" fill={C.copper} opacity="0.85" />
      </Phone>
      <Note x={61} y={226} anchor="middle">
        {t.mobile}
      </Note>

      <Flow d="M102 83C124 83 122 112 142 112" arrow="M138 108l4 4-4 4" />
      <Flow d="M86 173C122 173 122 148 142 148" arrow="M138 144l4 4-4 4" />

      {/* Proxy : un service par besoin */}
      <rect x="146" y="58" width="112" height="146" rx="10" fill={C.canvas} stroke={C.copper} strokeWidth="1.4" />
      {t.proxyServices.map((label, i) => (
        <g key={label}>
          <rect x="156" y={70 + i * 32} width="92" height="24" rx="5" fill={C.panel} stroke={C.soft} />
          <circle cx="168" cy={82 + i * 32} r="4" fill="none" stroke={i === 2 ? C.copper : C.line} strokeWidth="1.2" />
          <Note x={178} y={85 + i * 32}>
            {label}
          </Note>
        </g>
      ))}
      <Note x={202} y={220} anchor="middle">
        {t.proxy}
      </Note>

      <Flow d="M262 122H300" arrow="M296 118l4 4-4 4" />
      <Flow d="M300 142H262" arrow="M266 138l-4 4 4 4" />
      <Bank x={310} y={100} />
      <Note x={340} y={172} anchor="middle">
        {t.coreBanking}
      </Note>
    </>
  );
}

// ---------- Intégration : configuration → moteur d'appel → API partenaire ----------
function Executor({ t }: { t: Fig }) {
  return (
    <>
      {/* Configuration */}
      <g>
        <rect x="18" y="62" width="100" height="120" rx="8" fill={C.panel} stroke={C.line} strokeWidth="1.3" />
        <text x="28" y="80" fill={C.muted} className="font-mono" fontSize="9">
          {"{"}
        </text>
        {t.configKeys.map((k, i) => (
          <g key={k}>
            <Note x={34} y={98 + i * 18}>
              {k}
            </Note>
            <rect x="76" y={94 + i * 18} width={[30, 18, 26, 34][i]} height="3" rx="1.5" fill={i === 0 ? C.copper : C.line} />
          </g>
        ))}
        <text x="28" y="174" fill={C.muted} className="font-mono" fontSize="9">
          {"}"}
        </text>
        <Note x={18} y={198}>
          {t.configuration}
        </Note>
      </g>

      <Flow d="M122 122H146" arrow="M142 118l4 4-4 4" />

      {/* Moteur : trois étapes */}
      <rect x="150" y="56" width="104" height="132" rx="10" fill={C.canvas} stroke={C.copper} strokeWidth="1.4" />
      {t.execSteps.map((label, i) => (
        <g key={label}>
          <rect x="160" y={70 + i * 36} width="84" height="26" rx="5" fill={C.panel} stroke={C.soft} />
          <circle cx="173" cy={83 + i * 36} r="7" fill="none" stroke={i === 1 ? C.copper : C.line} strokeWidth="1.2" />
          <text x="173" y={86 + i * 36} textAnchor="middle" fill={C.fg} className="font-mono" fontSize="7.5">
            {i + 1}
          </text>
          <Note x={186} y={86 + i * 36}>
            {label}
          </Note>
        </g>
      ))}

      {/* Cache des jetons */}
      <path d="M202 188v10" stroke={C.soft} strokeWidth="1" strokeDasharray="2 2" />
      <g>
        <path d="M184 202v14a18 4.5 0 0 0 36 0v-14" fill={C.panel} stroke={C.line} strokeWidth="1.1" />
        <ellipse cx="202" cy="202" rx="18" ry="4.5" fill={C.panel} stroke={C.line} strokeWidth="1.1" />
      </g>
      <Note x={226} y={214}>
        {t.tokenCache}
      </Note>

      <Flow d="M258 106H300" arrow="M296 102l4 4-4 4" />
      <Flow d="M300 140H258" arrow="M262 136l-4 4 4 4" />
      <Note x={279} y={98} anchor="middle">
        {t.request}
      </Note>
      <Note x={279} y={154} anchor="middle">
        {t.response}
      </Note>

      {/* API partenaire */}
      <g>
        <rect x="304" y="82" width="78" height="84" rx="8" fill={C.panel} stroke={C.line} strokeWidth="1.3" />
        <text x="343" y="118" textAnchor="middle" fill={C.fg} className="font-mono" fontSize="14">
          {"{ }"}
        </text>
        <Lines x={322} y={132} widths={[42, 28]} gap={9} />
        <Note x={343} y={182} anchor="middle">
          {t.partnerApi}
        </Note>
      </g>
    </>
  );
}

/** Base de données (cylindre). */
function Db({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x} ${y}v68a32 9 0 0 0 64 0v-68`} fill={C.panel} stroke={C.line} strokeWidth="1.3" />
      <ellipse cx={x + 32} cy={y} rx="32" ry="9" fill={C.panel} stroke={C.line} strokeWidth="1.3" />
      <path d={`M${x} ${y + 23}a32 9 0 0 0 64 0M${x} ${y + 46}a32 9 0 0 0 64 0`} fill="none" stroke={C.soft} strokeWidth="1.1" />
    </g>
  );
}

// ---------- Réplication : base source → tâches planifiées → base destination ----------
function Sync({ t }: { t: Fig }) {
  const marks = ["+", "=", "~", "=", "−"];
  return (
    <>
      <Db x={18} y={96} />
      <Note x={50} y={196} anchor="middle">
        {t.source}
      </Note>

      <Flow d="M88 132H118" arrow="M114 128l4 4-4 4" />

      <rect x="122" y="48" width="156" height="164" rx="10" fill={C.canvas} stroke={C.copper} strokeWidth="1.4" />
      <circle cx="140" cy="67" r="7" fill="none" stroke={C.line} strokeWidth="1.2" />
      <path d="M140 63v4l3 2" fill="none" stroke={C.copper} strokeWidth="1.2" strokeLinecap="round" />
      <Note x={154} y={70}>
        {t.scheduled}
      </Note>
      {marks.map((m, i) => {
        const changed = m !== "=";
        return (
          <g key={i}>
            <rect x="134" y={84 + i * 23} width="132" height="17" rx="4" fill={C.panel} stroke={changed ? C.copper : C.soft} strokeWidth={changed ? 1.1 : 1} />
            <text x="145" y={96 + i * 23} textAnchor="middle" fill={changed ? C.copper : C.muted} className="font-mono" fontSize="10">
              {m}
            </text>
            <rect x="156" y={91 + i * 23} width={[34, 40, 28, 38, 30][i]} height="3" rx="1.5" fill={C.line} />
            {t.syncOps[i] && (
              <Note x={260} y={95 + i * 23} anchor="end">
                {t.syncOps[i]}
              </Note>
            )}
          </g>
        );
      })}

      <Flow d="M282 132H314" arrow="M310 128l4 4-4 4" />
      <Db x={318} y={96} />
      <Note x={350} y={196} anchor="middle">
        {t.target}
      </Note>
      <Note x={200} y={228} anchor="middle">
        {t.runLog}
      </Note>
    </>
  );
}

// ---------- Gestion et évaluation : tableau de suivi → export Excel ----------
function Sheet({ t }: { t: Fig }) {
  return (
    <>
      <g>
        <rect x="20" y="36" width="206" height="184" rx="8" fill={C.panel} stroke={C.line} strokeWidth="1.3" />
        <rect x="32" y="50" width="70" height="5" rx="2.5" fill={C.fg} opacity="0.7" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={32 + i * 64} y="66" width="56" height="34" rx="4" fill={C.canvas} stroke={C.soft} />
            <rect x={40 + i * 64} y="76" width="24" height="5" rx="2.5" fill={i === 1 ? C.copper : C.fg} opacity="0.8" />
            <rect x={40 + i * 64} y="88" width="38" height="3" rx="1.5" fill={C.line} />
          </g>
        ))}
        {[96, 70, 110, 44].map((w, i) => (
          <g key={i}>
            <rect x="32" y={118 + i * 16} width="38" height="3" rx="1.5" fill={C.line} />
            <rect x="80" y={117 + i * 16} width="132" height="5" rx="2.5" fill={C.canvas} stroke={C.soft} strokeWidth="0.8" />
            <rect x="80" y={117 + i * 16} width={w} height="5" rx="2.5" fill={C.copper} opacity={i === 2 ? 1 : 0.55} />
          </g>
        ))}
        <rect x="150" y="190" width="62" height="18" rx="5" fill={C.copper} />
        <text x="181" y="202" textAnchor="middle" fill="var(--on-copper)" fontSize="7.5" fontWeight="600">
          {t.exportLabel}
        </text>
        <Note x={20} y={236}>
          {t.evaluation}
        </Note>
      </g>

      <Flow d="M230 128H262" arrow="M258 124l4 4-4 4" />

      {/* Classeur exporté */}
      <g>
        <path d="M268 50h80l20 20v140h-100z" fill={C.panel} stroke={C.line} strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M348 50v20h20" fill="none" stroke={C.line} strokeWidth="1.2" strokeLinejoin="round" />
        <rect x="278" y="60" width="34" height="14" rx="3" fill="none" stroke={C.copper} strokeWidth="1.2" />
        <text x="295" y="70" textAnchor="middle" fill={C.copper} className="font-mono" fontSize="7.5">
          XLSX
        </text>
        <rect x="278" y="86" width="80" height="16" fill={C.copper} opacity="0.18" />
        {[86, 102, 118, 134, 150, 166, 182, 198].map((y) => (
          <path key={y} d={`M278 ${y}h80`} stroke={C.soft} strokeWidth="1" />
        ))}
        {[278, 302, 332, 358].map((x) => (
          <path key={x} d={`M${x} 86v112`} stroke={C.soft} strokeWidth="1" />
        ))}
        <Note x={318} y={226} anchor="middle">
          {t.excel}
        </Note>
      </g>
    </>
  );
}

const FIGURES: Record<Project["figure"], (props: { t: Fig }) => ReactNode> = {
  payment: Payment,
  treasury: Treasury,
  sms: Sms,
  score: Score,
  proxy: Proxy,
  executor: Executor,
  sync: Sync,
  notify: Notify,
  board: Board,
  sheet: Sheet,
  pos: Pos,
  energy: Energy,
  agri: Agri,
};

export function ProjectFigure({
  lang,
  figure,
  className = "",
  wide = false,
}: {
  lang: Locale;
  figure: Project["figure"];
  className?: string;
  /** Format panoramique (page projet) */
  wide?: boolean;
}) {
  const Figure = FIGURES[figure];
  return (
    <div
      className={`blueprint flex ${wide ? "aspect-[4/3] sm:aspect-[16/7]" : "aspect-[400/260]"} items-center justify-center overflow-hidden rounded-lg border border-rule bg-canvas ${className}`}
    >
      <svg viewBox="0 0 400 260" aria-hidden className="h-full max-h-full w-full">
        <Figure t={getUi(lang).figure} />
      </svg>
    </div>
  );
}
