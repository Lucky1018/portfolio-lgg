import Link from "next/link";
import { getContent, projectBySlug } from "@/data/content";
import { paths, type Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { Section } from "./Section";

/** Expérience : frise éditoriale, du poste actuel au premier. */
export function Experience({ lang }: { lang: Locale }) {
  const c = getContent(lang);
  const ui = getUi(lang).experience;
  const { id, label } = c.sections.find((s) => s.key === "experience")!;
  return (
    <Section id={id} label={label} title={ui.title}>
      <ol className="relative">
        {c.experiences.map((xp) => (
          <li key={xp.company} data-reveal className="grid gap-y-4 border-t border-rule py-12 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-x-10">
            <div className="lg:col-span-3">
              <p className="flex items-center gap-2.5 font-mono text-sm">
                <span
                  aria-hidden
                  className={`size-2 rotate-45 ${xp.current ? "bg-copper" : "border border-strong"}`}
                />
                <time dateTime={xp.start}>{xp.period}</time>
              </p>
              <p className="mt-2 font-display text-2xl font-semibold tracking-tight">{xp.company}</p>
              <p className="note mt-1">{xp.place}</p>
            </div>

            <div className="lg:col-span-9">
              <h3 className="font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-semibold tracking-tight">{xp.role}</h3>
              <p className="prose-measure mt-3 text-lg text-fg/85">{xp.summary}</p>
              <ul className="prose-measure mt-6 space-y-2.5">
                {xp.tasks.map((t) => (
                  <li key={t} className="flex gap-3 text-fg/80">
                    <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-copper" />
                    {t}
                  </li>
                ))}
              </ul>
              {xp.projects.length > 0 && (
                <div className="mt-7 flex flex-wrap items-baseline gap-x-4 gap-y-2">
                  <span className="note">{ui.projects}</span>
                  {xp.projects.map((slug) => {
                    const p = projectBySlug(c, slug);
                    return p ? (
                      <Link key={slug} href={paths.project(lang, slug)} className="link text-[0.95rem]">
                        {p.title}
                      </Link>
                    ) : null;
                  })}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
