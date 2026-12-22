import type { Metadata } from "next";
import { getContent, publicSocials } from "@/data/content";
import type { Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";

// Version imprimable du CV, générée depuis src/data/cv.ts (et cv.en.ts en anglais).
// Les PDF public/cv.pdf et public/cv-en.pdf sont produits à partir de ces pages : `npm run cv`.
export const cvMetadata: Metadata = {
  title: "CV",
  robots: { index: false, follow: false },
};

export function CvView({ lang }: { lang: Locale }) {
  const c = getContent(lang);
  const { education, experiences, expertise, interests, profile, site, volunteering } = c;
  const t = getUi(lang).cv;
  return (
    <div data-theme="light" className="cv mx-auto min-h-screen max-w-[210mm] bg-white text-[10pt] leading-[1.45] text-fg">
      <style>{`html,body{background:#fff}.cv{-webkit-print-color-adjust:exact;print-color-adjust:exact}@page{size:A4;margin:0}`}</style>
      <div className="grid h-[297mm] grid-cols-[62mm_1fr] overflow-hidden">
        <aside className="bg-panel px-[8mm] py-[10mm] text-[9pt]">
          <svg aria-hidden viewBox="0 0 32 32" className="size-10">
            <polygon points="16,3 27.26,9.5 27.26,22.5 16,29 4.74,22.5 4.74,9.5" fill="none" stroke="#111315" strokeWidth="1.6" />
            <polygon points="16,10 21.2,13 21.2,19 16,22 10.8,19 10.8,13" fill="#d9824b" />
          </svg>

          <h2 className="mt-6 font-display text-[11pt] font-semibold">{t.contact}</h2>
          <ul className="mt-2 space-y-1">
            <li>{profile.email}</li>
            <li>{profile.city}</li>
            <li>{site.url.replace("https://", "")}</li>
            {publicSocials(c).map((s) => (
              <li key={s.label}>{s.url.replace("https://www.", "")}</li>
            ))}
          </ul>

          <h2 className="mt-5 font-display text-[11pt] font-semibold">{t.expertise}</h2>
          <ul className="mt-2 space-y-1.5">
            {expertise.map((d) => (
              <li key={d.id}>
                <span className="block font-medium">{d.title}</span>
                <span className="text-muted">{d.items.join(", ")}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-5 font-display text-[11pt] font-semibold">{t.languages}</h2>
          <ul className="mt-2 space-y-1">
            {profile.languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>

          <h2 className="mt-5 font-display text-[11pt] font-semibold">{t.interests}</h2>
          <p className="mt-2">{interests.join(", ")}</p>

          <h2 className="mt-5 font-display text-[11pt] font-semibold">{t.volunteering}</h2>
          <ul className="mt-2 space-y-2">
            {volunteering.map((v) => (
              <li key={v.role}>
                {v.role}
                <span className="block text-muted">{v.period}</span>
              </li>
            ))}
          </ul>
          <p className="mt-1 text-muted">{volunteering[0].org}</p>
        </aside>

        <main className="px-[11mm] py-[12mm]">
          <h1 className="font-display text-[24pt] leading-none font-semibold tracking-tight">{profile.fullName}</h1>
          <p className="mt-2 font-display text-[12pt] font-medium text-copper-fg">
            {profile.title}
            {profile.titleAlt && ` - ${profile.titleAlt}`}
          </p>
          <p className="mt-4 text-fg/85">{profile.intro}</p>

          <h2 className="mt-7 border-b border-strong pb-1 font-display text-[12pt] font-semibold">{t.experience}</h2>
          {experiences.map((xp) => (
            <section key={xp.company} className="mt-4 break-inside-avoid">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-[11pt] font-semibold">{xp.role}</h3>
                <span className="shrink-0 text-muted">{xp.period}</span>
              </div>
              <p className="font-medium text-muted">
                {xp.company}, {xp.place}
              </p>
              <ul className="mt-1.5 space-y-0.5">
                {xp.tasks.map((t) => (
                  <li key={t} className="flex gap-2">
                    <span aria-hidden className="mt-[0.65em] h-px w-2 shrink-0 bg-copper" />
                    {t}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <h2 className="mt-7 border-b border-strong pb-1 font-display text-[12pt] font-semibold">{t.education}</h2>
          <ul className="mt-3 space-y-2.5">
            {education.map((e) => (
              <li key={e.title} className="flex items-baseline justify-between gap-4">
                <span>
                  <span className="block font-medium">
                    {e.title} ({e.level})
                  </span>
                  <span className="text-muted">{e.school}</span>
                </span>
                <span className="shrink-0 text-muted">{e.year}</span>
              </li>
            ))}
          </ul>
        </main>
      </div>
    </div>
  );
}
