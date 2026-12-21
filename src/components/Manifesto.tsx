import { getContent } from "@/data/content";
import type { Locale } from "@/i18n/config";

const r2 = (n: number) => Math.round(n * 100) / 100;

/** Hexagones concentriques : `level` = anneau mis en évidence (0 = le cœur métier). */
function Layers({ level, total }: { level: number; total: number }) {
  const hex = (R: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 180) * (60 * i - 90);
      return `${r2(24 + R * Math.cos(a))},${r2(24 + R * Math.sin(a))}`;
    }).join(" ");
  return (
    <svg aria-hidden viewBox="0 0 48 48" className="size-12 shrink-0">
      {Array.from({ length: total }, (_, i) => {
        const R = 5 + i * 4.6;
        const on = i === level;
        return (
          <polygon
            key={i}
            points={hex(R)}
            fill={on && i === 0 ? "var(--copper)" : "none"}
            stroke={on ? "var(--copper)" : "var(--strong)"}
            strokeWidth={on ? 1.6 : 1}
          />
        );
      })}
    </svg>
  );
}

/**
 * Manifeste : la vision en deux phrases, puis les principes, du cœur métier
 * vers l'extérieur - chaque pictogramme montre la couche concernée.
 */
export function Manifesto({ lang }: { lang: Locale }) {
  const { manifesto, sections } = getContent(lang);
  const { title, principles } = manifesto;
  const { id, label } = sections.find((s) => s.key === "manifesto")!;
  return (
    <section id={id} aria-labelledby={`${id}-titre`} className="scroll-mt-16 border-t border-rule py-24 lg:py-36">
      <div className="wrap">
        <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-10">
          <p className="note pt-3 lg:col-span-3" data-reveal>
            {label}
          </p>
          <h2 id={`${id}-titre`} data-split className="display text-[clamp(2.6rem,7vw,6.2rem)] lg:col-span-9">
            {title[0]}
            <br />
            <span className="text-muted">{title[1]}</span>
          </h2>
        </div>

        <ol className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-24 lg:ml-[25%] lg:grid-cols-3 lg:pl-3">
          {principles.map((p, i) => (
            <li key={p.title} data-reveal className="flex gap-5">
              <Layers level={i} total={principles.length} />
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-muted">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
