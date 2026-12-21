import { getContent } from "@/data/content";
import type { Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { Section } from "./Section";

/** Formation : volontairement concise, avec l'engagement associatif et les langues. */
export function Education({ lang }: { lang: Locale }) {
  const { education, interests, profile, volunteering, sections } = getContent(lang);
  const ui = getUi(lang).education;
  const { id, label } = sections.find((s) => s.key === "education")!;
  return (
    <Section id={id} label={label} title={ui.title} compact>
      <ol className="border-t border-rule">
        {education.map((e) => (
          <li key={e.title} data-reveal className="grid grid-cols-[4rem_1fr] gap-x-6 border-b border-rule py-5 sm:grid-cols-12">
            <span className="font-mono text-sm text-muted sm:col-span-2">{e.year}</span>
            <span className="sm:col-span-6">
              <span className="block font-medium">{e.title}</span>
              <span className="text-sm text-muted sm:hidden">
                {e.school}, {e.level}
              </span>
            </span>
            <span className="hidden text-muted sm:col-span-3 sm:block">{e.school}</span>
            <span className="note hidden text-right sm:col-span-1 sm:block">{e.level}</span>
          </li>
        ))}
      </ol>

      <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
        <div>
          <h3 className="font-display text-lg font-semibold tracking-tight">{ui.volunteering}</h3>
          <ul className="mt-4 space-y-3 text-[0.95rem]">
            {volunteering.map((v) => (
              <li key={v.role}>
                <span className="block">{v.role}</span>
                <span className="note">{v.period}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted">{volunteering[0].org}</p>
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold tracking-tight">{ui.languages}</h3>
          <ul className="mt-4 space-y-2 text-[0.95rem]">
            {profile.languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold tracking-tight">{ui.interests}</h3>
          <ul className="mt-4 space-y-2 text-[0.95rem]">
            {interests.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
