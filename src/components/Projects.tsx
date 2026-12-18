import Link from "next/link";
import { projects } from "@/data/cv";
import { ProjectFigure } from "./ProjectFigure";
import { Section } from "./Section";

export function ArrowIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M6 14 14 6m0 0H7.5M14 6v6.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Projets : les réalisations phares en études de cas, puis le catalogue complet. */
export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <Section
      id="projets"
      label="Projets"
      title="Des plateformes métiers conçues pour durer."
      intro="Fintech, banque, communication et applications métiers, de la conception à la mise en production. Les projets confidentiels sont présentés sans aucune donnée client ni détail interne."
    >
      <div className="space-y-20 lg:space-y-28">
        {featured.map((p, i) => (
          <article
            key={p.slug}
            data-reveal
            aria-labelledby={`projet-${p.slug}`}
            className="group grid items-center gap-y-8 lg:grid-cols-12 lg:gap-x-10"
          >
            <Link
              href={`/projets/${p.slug}`}
              tabIndex={-1}
              aria-hidden
              className={`block lg:col-span-7 ${i % 2 ? "lg:order-2 lg:col-start-6" : ""}`}
            >
              <ProjectFigure
                figure={p.figure}
                className="transition-[border-color,transform] duration-500 group-hover:border-strong motion-safe:group-hover:-translate-y-1"
              />
            </Link>
            <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1 lg:col-start-1" : ""}`}>
              <p className="note">
                {p.sector}
                {p.confidential && <span className="ml-3 text-muted">Confidentiel</span>}
              </p>
              <h3 id={`projet-${p.slug}`} className="mt-3 font-display text-[clamp(2rem,3.6vw,2.9rem)] font-semibold leading-tight tracking-tight">
                {p.title}
              </h3>
              <p className="mt-1 text-lg text-fg/85">{p.tagline}</p>
              <p className="mt-5 text-muted">{p.summary}</p>
              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-rule pt-5 text-sm">
                <div>
                  <dt className="note">Rôle</dt>
                  <dd className="mt-1">{p.role}</dd>
                </div>
                <div>
                  <dt className="note">Contexte</dt>
                  <dd className="mt-1">{p.company}</dd>
                </div>
              </dl>
              <Link
                href={`/projets/${p.slug}`}
                className="mt-7 inline-flex min-h-11 items-center gap-2 font-medium text-copper-fg hover:underline hover:underline-offset-4"
              >
                Voir l&apos;étude de cas
                <span className="sr-only"> : {p.title}</span>
                <ArrowIcon />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-24 lg:mt-32">
        <h3 className="font-display text-2xl font-semibold tracking-tight" data-reveal>
          Autres réalisations
        </h3>
        <ul className="mt-6 border-t border-rule">
          {others.map((p) => (
            <li key={p.slug} data-reveal className="border-b border-rule">
              <Link
                href={`/projets/${p.slug}`}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 transition-colors hover:bg-panel sm:grid-cols-12 sm:px-3"
              >
                <span className="font-display text-xl font-semibold tracking-tight sm:col-span-4">{p.title}</span>
                <span className="col-start-1 text-muted sm:col-span-4 sm:col-start-auto">{p.tagline}</span>
                <span className="note hidden sm:col-span-3 sm:block">
                  {p.company}, {p.period}
                </span>
                <span className="col-start-2 row-span-2 row-start-1 justify-self-end text-muted transition-colors group-hover:text-copper-fg sm:col-span-1 sm:col-start-auto sm:row-auto">
                  <ArrowIcon className="size-5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
