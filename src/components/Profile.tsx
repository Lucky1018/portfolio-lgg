import { getContent } from "@/data/content";
import type { Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { Section } from "./Section";

/** Profil : blocs courts, chiffres vérifiables, puis la démarche (une vraie suite d'étapes). */
export function Profile({ lang }: { lang: Locale }) {
  const { approach, keyFacts, profileBlocks, sections } = getContent(lang);
  const ui = getUi(lang).profile;
  const { id, label } = sections.find((s) => s.key === "profile")!;
  return (
    <Section id={id} label={label} title={ui.title}>
      <div className="grid gap-y-16 lg:grid-cols-12 lg:gap-x-10">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 self-start lg:col-span-3 lg:grid-cols-1" data-reveal>
          {keyFacts.map((f) => (
            <div key={f.label} className="border-t border-rule pt-4">
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="block font-display text-4xl font-semibold tracking-tight">{f.value}</span>
                <span className="mt-1 block text-sm text-muted">{f.label}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-9">
          {profileBlocks.map((b) => (
            <div key={b.title} data-reveal className="border-t border-strong pt-5">
              <h3 className="font-display text-xl font-semibold tracking-tight">{b.title}</h3>
              <p className="mt-3 text-fg/80">{b.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-24 lg:mt-32 lg:grid lg:grid-cols-12 lg:gap-x-10">
        <h3 className="font-display text-2xl font-semibold tracking-tight lg:col-span-3" data-reveal>
          {ui.approach}
        </h3>
        <ol className="mt-8 grid gap-y-10 sm:grid-cols-2 sm:gap-x-10 lg:col-span-9 lg:mt-0 lg:grid-cols-4 lg:gap-x-6">
          {approach.map((step, i) => (
            <li key={step.title} data-reveal className="relative">
              <div className="flex items-center gap-3" aria-hidden>
                <span className="grid size-8 place-items-center rounded-full border border-copper font-mono text-xs text-copper-fg">
                  {i + 1}
                </span>
                {i < approach.length - 1 && <span className="hidden h-px flex-1 bg-strong lg:block" />}
              </div>
              <h4 className="mt-4 font-display text-lg font-semibold tracking-tight">
                <span className="sr-only">{ui.step(i + 1)}</span>
                {step.title}
              </h4>
              <p className="mt-2 text-[0.95rem] text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
