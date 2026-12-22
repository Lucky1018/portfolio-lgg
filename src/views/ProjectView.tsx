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
import type { Project } from "@/data/cv";
import { getContent, projectBySlug, sectionId } from "@/data/content";
import { ogImage } from "@/app/_shell/RootShell";
import { alternates, paths, type Locale } from "@/i18n/config";
import { getUi, type Ui } from "@/i18n/ui";
import { SkipLink } from "./SkipLink";

/** Une page statique par projet et par langue, générée au build. */
export function projectParams(lang: Locale) {
  return getContent(lang).projects.map((p) => ({ slug: p.slug }));
}

export function projectMetadata(lang: Locale, slug: string): Metadata {
  const { projects } = getContent(lang);
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `${p.title} - ${p.tagline}`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: paths.project(lang, p.slug), languages: alternates((l) => paths.project(l, p.slug)) },
    openGraph: {
      type: "article",
      url: paths.project(lang, p.slug),
      title,
      description: p.summary,
      images: [ogImage(lang)],
    },
  };
}

/** Rubriques de l'étude de cas : seules celles qui sont renseignées s'affichent. */
function caseSections(p: Project, t: Ui["project"]) {
  return [
    { title: t.context, text: p.context },
    { title: t.problem, text: p.problem },
    { title: t.objectives, list: p.objectives },
    { title: t.solution, text: p.solution },
    { title: t.features, list: p.features },
    { title: t.architecture, text: p.architecture },
    { title: t.responsibilities, list: p.responsibilities },
    { title: t.results, list: p.results },
  ].filter((s) => s.text || s.list?.length);
}

export function ProjectView({ lang, slug }: { lang: Locale; slug: string }) {
  const c = getContent(lang);
  const ui = getUi(lang);
  const t = ui.project;
  const p = projectBySlug(c, slug);
  if (!p) notFound();

  const { projects, profile } = c;
  const index = projects.indexOf(p);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const blocks = caseSections(p, t);
  const projectsSection = c.sections.find((s) => s.key === "projects")!;

  const facts = [
    { label: t.sector, value: p.sector },
    { label: t.company, value: p.company },
    { label: t.period, value: p.period },
    { label: t.role, value: p.role },
  ];

  return (
    <>
      <SkipLink lang={lang} />
      <GlobalMotion />
      <Header lang={lang} home={false} />
      <Ruler lang={lang} />
      <Tracker />

      <main id="contenu" className="pt-28 sm:pt-36">
        <article className="wrap" aria-labelledby="projet-titre">
          <nav aria-label={t.breadcrumb} className="note">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href={paths.home(lang)} className="link">
                  {ui.home}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={paths.home(lang, sectionId(c, "projects"))} className="link">
                  {projectsSection.label}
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
                {p.confidential && <span className="ml-3">{t.confidential}</span>}
              </p>
              <h1 id="projet-titre" data-split className="display mt-4 text-[clamp(2.8rem,7vw,6rem)]">
                {p.title}
              </h1>
              <p className="mt-4 font-display text-[clamp(1.3rem,2.4vw,1.75rem)] tracking-tight text-fg/85">
                {p.tagline}
              </p>
            </div>
          </header>

          <ProjectFigure lang={lang} figure={p.figure} wide className="mt-12 lg:mt-16" />

          <div className="mt-14 grid gap-y-12 pb-24 lg:mt-20 lg:grid-cols-12 lg:gap-x-10 lg:pb-36">
            <aside className="lg:col-span-4" aria-label={t.facts}>
              <dl className="space-y-5 border-t border-strong pt-5 lg:sticky lg:top-24">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="note">{f.label}</dt>
                    <dd className="mt-1">{f.value}</dd>
                  </div>
                ))}
                {p.technologies && p.technologies.length > 0 && (
                  <div>
                    <dt className="note">{t.technologies}</dt>
                    <dd className="mt-2">
                      <ul className="flex flex-wrap gap-2">
                        {p.technologies.map((tech) => (
                          <li key={tech} className="rounded-[5px] border border-rule px-2.5 py-1 font-mono text-[0.8rem]">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                )}
                {p.url && (
                  <div>
                    <dt className="note">{t.site}</dt>
                    <dd className="mt-1">
                      <a href={p.url} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1.5">
                        {p.url.replace(/^https?:\/\//, "")}
                        <ArrowIcon />
                        <span className="sr-only">{ui.newTab}</span>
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
                  {t.confidentialNote}
                </p>
              )}
            </div>
          </div>
        </article>

        <nav aria-label={t.others} className="border-t border-rule">
          <div className="wrap grid sm:grid-cols-2">
            <Link href={paths.project(lang, prev.slug)} className="group py-10 sm:border-r sm:border-rule sm:pr-10">
              <span className="note">{t.previous}</span>
              <span className="mt-2 block font-display text-2xl font-semibold tracking-tight group-hover:text-copper-fg">
                {prev.title}
              </span>
            </Link>
            <Link
              href={paths.project(lang, next.slug)}
              className="group border-t border-rule py-10 sm:border-t-0 sm:pl-10 sm:text-right"
            >
              <span className="note">{t.next}</span>
              <span className="mt-2 block font-display text-2xl font-semibold tracking-tight group-hover:text-copper-fg">
                {next.title}
              </span>
            </Link>
          </div>
        </nav>

        <div className="wrap pb-10">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">
            {t.discuss}
          </a>
        </div>
        <Footer lang={lang} />
      </main>
    </>
  );
}
