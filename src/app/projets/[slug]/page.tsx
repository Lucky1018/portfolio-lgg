import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Contact";
import { Header } from "@/components/Header";
import { GlobalMotion } from "@/components/motion";
import { ProjectFigure } from "@/components/ProjectFigure";
import { ArrowIcon } from "@/components/Projects";
import { Ruler } from "@/components/Ruler";
import { Tracker } from "@/components/Tracker";
import { profile, projectBySlug, projects, type Project } from "@/data/cv";

// Une page statique par projet, générée au build ; aucune autre URL n'existe.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projets/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return {};
  const title = `${p.title} - ${p.tagline}`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/projets/${p.slug}` },
    openGraph: {
      type: "article",
      url: `/projets/${p.slug}`,
      title,
      description: p.summary,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: `${profile.fullName}, ${profile.title}` }],
    },
  };
}

/** Rubriques de l'étude de cas : seules celles qui sont renseignées s'affichent. */
function caseSections(p: Project) {
  return [
    { title: "Contexte métier", text: p.context },
    { title: "Problématique", text: p.problem },
    { title: "Objectifs", list: p.objectives },
    { title: "Solution proposée", text: p.solution },
    { title: "Architecture technique", text: p.architecture },
    { title: "Responsabilités", list: p.responsibilities },
    { title: "Résultats", list: p.results },
  ].filter((s) => s.text || s.list?.length);
}

export default async function ProjectPage({ params }: PageProps<"/projets/[slug]">) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();

  const index = projects.indexOf(p);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const blocks = caseSections(p);

  const facts = [
    { label: "Secteur", value: p.sector },
    { label: "Réalisé chez", value: p.company },
    { label: "Période", value: p.period },
    { label: "Mon rôle", value: p.role },
  ];

  return (
    <>
      <a
        href="#contenu"
        className="sr-only z-[100] rounded-md bg-copper px-4 py-2 font-medium text-on-copper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Aller au contenu
      </a>
      <GlobalMotion />
      <Header home={false} />
      <Ruler />
      <Tracker />

      <main id="contenu" className="pt-28 sm:pt-36">
        <article className="wrap" aria-labelledby="projet-titre">
          <nav aria-label="Fil d'Ariane" className="note">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="link">
                  Accueil
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/#projets" className="link">
                  Projets
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-fg">
                {p.title}
              </li>
            </ol>
          </nav>

          <header className="mt-10 grid gap-y-6 lg:grid-cols-12 lg:gap-x-10">
            <div className="lg:col-span-8">
              <p className="note">
                {p.sector}
                {p.confidential && <span className="ml-3">Projet confidentiel</span>}
              </p>
              <h1 id="projet-titre" data-split className="display mt-4 text-[clamp(2.8rem,7vw,6rem)]">
                {p.title}
              </h1>
              <p className="mt-4 font-display text-[clamp(1.3rem,2.4vw,1.75rem)] tracking-tight text-fg/85">
                {p.tagline}
              </p>
            </div>
          </header>

          <ProjectFigure figure={p.figure} wide className="mt-12 lg:mt-16" />

          <div className="mt-14 grid gap-y-12 pb-24 lg:mt-20 lg:grid-cols-12 lg:gap-x-10 lg:pb-36">
            <aside className="lg:col-span-4" aria-label="Fiche du projet">
              <dl className="space-y-5 border-t border-strong pt-5 lg:sticky lg:top-24">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="note">{f.label}</dt>
                    <dd className="mt-1">{f.value}</dd>
                  </div>
                ))}
                {p.technologies && p.technologies.length > 0 && (
                  <div>
                    <dt className="note">Technologies</dt>
                    <dd className="mt-2">
                      <ul className="flex flex-wrap gap-2">
                        {p.technologies.map((t) => (
                          <li key={t} className="rounded-[5px] border border-rule px-2.5 py-1 font-mono text-[0.8rem]">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                )}
                {p.url && (
                  <div>
                    <dt className="note">Site</dt>
                    <dd className="mt-1">
                      <a href={p.url} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1.5">
                        {p.url.replace(/^https?:\/\//, "")}
                        <ArrowIcon />
                        <span className="sr-only">(nouvel onglet)</span>
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            </aside>

            <div className="lg:col-span-8">
              <p className="prose-measure text-xl leading-relaxed text-fg/90" data-reveal>
                {p.summary}
              </p>

              {blocks.map((b) => (
                <section key={b.title} className="prose-measure mt-12 border-t border-rule pt-6" data-reveal>
                  <h2 className="font-display text-2xl font-semibold tracking-tight">{b.title}</h2>
                  {b.text && <p className="mt-3 text-fg/85">{b.text}</p>}
                  {b.list && (
                    <ul className="mt-4 space-y-2.5">
                      {b.list.map((item) => (
                        <li key={item} className="flex gap-3 text-fg/85">
                          <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-copper" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {p.confidential && (
                <p className="prose-measure mt-12 rounded-lg border border-rule bg-panel p-5 text-sm text-muted" data-reveal>
                  Projet réalisé pour un client : cette présentation ne contient ni donnée client, ni information
                  bancaire, ni détail interne. L&apos;illustration est un schéma original, pas une capture d&apos;écran.
                </p>
              )}
            </div>
          </div>
        </article>

        <nav aria-label="Autres projets" className="border-t border-rule">
          <div className="wrap grid sm:grid-cols-2">
            <Link href={`/projets/${prev.slug}`} className="group py-10 sm:border-r sm:border-rule sm:pr-10">
              <span className="note">Projet précédent</span>
              <span className="mt-2 block font-display text-2xl font-semibold tracking-tight group-hover:text-copper-fg">
                {prev.title}
              </span>
            </Link>
            <Link href={`/projets/${next.slug}`} className="group border-t border-rule py-10 sm:border-t-0 sm:pl-10 sm:text-right">
              <span className="note">Projet suivant</span>
              <span className="mt-2 block font-display text-2xl font-semibold tracking-tight group-hover:text-copper-fg">
                {next.title}
              </span>
            </Link>
          </div>
        </nav>

        <div className="wrap pb-10">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">
            Discuter d&apos;un projet similaire
          </a>
        </div>
        <Footer />
      </main>
    </>
  );
}
