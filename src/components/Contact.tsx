"use client";

import { useRef, useState } from "react";
import { getContent, publicSocials } from "@/data/content";
import type { Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { scrollToTarget } from "@/lib/scroll";
import { DownloadIcon } from "./Hero";
import { Mark } from "./Header";

/**
 * Contact : pas de formulaire (aucun service d'envoi n'est configuré) ;
 * l'e-mail, la copie de l'adresse avec confirmation, et le CV.
 */
export function Contact({ lang }: { lang: Locale }) {
  const c = getContent(lang);
  const { profile } = c;
  const ui = getUi(lang);
  const t = ui.contact;
  const { id, label } = c.sections.find((s) => s.key === "contact")!;
  const socials = publicSocials(c);
  const [copied, setCopied] = useState<"ok" | "error" | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied("ok");
    } catch {
      setCopied("error");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 3000);
  };

  return (
    <section id={id} aria-labelledby={`${id}-titre`} className="scroll-mt-16 border-t border-rule pt-24 lg:pt-36">
      <div className="wrap">
        <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-10">
          <p className="note pt-3 lg:col-span-3" data-reveal>
            {label}
          </p>
          <div className="lg:col-span-9">
            <h2 id={`${id}-titre`} data-split className="display text-[clamp(2.3rem,5.4vw,4.6rem)]">
              {t.title}
            </h2>

            <div className="mt-12 flex flex-wrap items-center gap-3" data-reveal>
              <a href={`mailto:${profile.email}`} className="btn btn-primary">
                {t.email}
              </a>
              <button type="button" onClick={copy} className="btn btn-ghost">
                {copied === "ok" ? t.copied : t.copy}
              </button>
              {profile.cvUrl && (
                <a href={profile.cvUrl} download className="btn btn-ghost">
                  <DownloadIcon />
                  {ui.downloadCv}
                </a>
              )}
            </div>
            <p role="status" className="mt-3 min-h-6 text-sm text-muted">
              {copied === "ok" && t.copiedStatus(profile.email)}
              {copied === "error" && t.copyError(profile.email)}
            </p>

            <dl className="mt-10 grid gap-8 border-t border-rule pt-8 sm:grid-cols-3" data-reveal>
              <div>
                <dt className="note">{t.emailLabel}</dt>
                <dd className="mt-1">
                  <a href={`mailto:${profile.email}`} className="link break-all">
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="note">{t.location}</dt>
                <dd className="mt-1">{profile.city}</dd>
              </div>
              {socials.length > 0 && (
                <div>
                  <dt className="note">{t.networks}</dt>
                  <dd className="mt-1 flex flex-wrap gap-x-4">
                    {socials.map((s) => (
                      <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="link">
                        {s.label}
                        <span className="sr-only"> {ui.newTab}</span>
                      </a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </div>
      <Footer lang={lang} />
    </section>
  );
}

export function Footer({ lang }: { lang: Locale }) {
  const { profile } = getContent(lang);
  const t = getUi(lang).footer;
  return (
    <footer className="mt-24 border-t border-rule pb-24 lg:pb-0">
      <div className="wrap flex flex-col gap-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2.5">
          <Mark className="size-5 text-fg" />
          {profile.fullName}, {profile.title.toLowerCase()}
        </p>
        <div className="flex items-center gap-6">
          <span className="hidden lg:inline">
            {t.shortcuts} <kbd className="font-mono text-fg">?</kbd>
          </span>
          <button
            type="button"
            onClick={() => scrollToTarget("top")}
            className="inline-flex min-h-11 items-center hover:text-fg"
          >
            {t.top}
          </button>
        </div>
      </div>
    </footer>
  );
}
