"use client";

import { useRef, useState } from "react";
import { expertise } from "@/data/cv";
import { Section } from "./Section";
import { SystemDiagram } from "./SystemDiagram";
import { useDiagramMotion } from "./diagramMotion";

const DIAGRAM_TITLE =
  "Schéma d'architecture hexagonale : le domaine métier au centre, des ports entrants reliés à l'interface web, à l'API REST et à l'identité, des ports sortants reliés à la base de données, aux notifications et aux systèmes externes";

/**
 * Architecture & expertise : chaque domaine de compétence éclaire une partie
 * du schéma. Survol, focus clavier ou clic : le schéma met la zone en évidence.
 * Toutes les compétences restent lisibles sans interaction.
 */
export function Expertise() {
  const [selected, setSelected] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const figure = useRef<HTMLDivElement>(null);
  useDiagramMotion(figure);

  const current = expertise.find((d) => d.id === (preview ?? selected));
  const focus = current ? current.zones : null;

  return (
    <Section
      id="expertise"
      label="Architecture & expertise"
      title="Le métier au centre, la technique en adaptateurs."
      intro="Chaque domaine d'expertise correspond à une partie du système. Sélectionnez-en un pour le situer dans le schéma."
    >
      <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-10">
        {/* Schéma : grand format sur ordinateur, vertical sur mobile */}
        <div className="lg:sticky lg:top-24 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:self-start">
          <figure ref={figure} data-diagram className="blueprint rounded-lg border border-rule p-3 sm:p-5">
            <SystemDiagram variant="wide" focus={focus} title={DIAGRAM_TITLE} className="hidden w-full md:block" />
            <SystemDiagram variant="tall" focus={focus} title={DIAGRAM_TITLE} className="mx-auto w-full max-w-[24rem] md:hidden" />
            <figcaption className="note mt-3 px-1" aria-live="polite">
              {current ? `${current.title} : ${current.summary}` : "Architecture hexagonale (Ports & Adapters)"}
            </figcaption>
          </figure>
        </div>

        <ul className="lg:col-span-5 lg:row-start-1" onPointerLeave={() => setPreview(null)}>
          {expertise.map((d) => {
            const on = selected === d.id;
            return (
              <li key={d.id} data-reveal className="border-t border-rule last:border-b">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSelected(on ? null : d.id)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setPreview(d.id)}
                  onFocus={() => setPreview(d.id)}
                  onBlur={() => setPreview(null)}
                  className={`group flex w-full items-start gap-4 py-5 text-left transition-colors ${
                    on ? "text-fg" : "text-fg/90 hover:text-fg"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`mt-2 size-2.5 shrink-0 rotate-45 border transition-colors ${
                      on || preview === d.id ? "border-copper bg-copper" : "border-strong"
                    }`}
                  />
                  <span className="flex-1">
                    <span className="block font-display text-xl font-semibold tracking-tight">{d.title}</span>
                    <span className="mt-1 block text-[0.95rem] text-muted">{d.summary}</span>
                  </span>
                  <span className="note mt-1 hidden group-hover:inline sm:group-focus-visible:inline" aria-hidden>
                    {on ? "retirer" : "situer"}
                  </span>
                </button>
                <ul className="-mt-1 flex flex-wrap gap-2 pb-5 pl-6.5" aria-label={`Compétences : ${d.title}`}>
                  {d.items.map((item) => (
                    <li
                      key={item}
                      className={`rounded-[5px] border px-2.5 py-1 font-mono text-[0.8rem] transition-colors ${
                        on ? "border-copper/70 text-fg" : "border-rule text-fg/80"
                      }`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
