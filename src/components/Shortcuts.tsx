"use client";

import { useEffect, useMemo, useRef } from "react";
import { getContent } from "@/data/content";
import type { Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { scrollToTarget } from "@/lib/scroll";
import { toggleTheme } from "@/lib/theme";

type Shortcut = { keys: string[]; label: string; codes: string[]; run: () => void };

// Les cinq sections de la navigation, accessibles avec les touches 1 à 5.
// `codes` = touches physiques : fonctionne en AZERTY comme en QWERTY.
function shortcutsFor(lang: Locale): Shortcut[] {
  const t = getUi(lang).shortcuts;
  const nav = getContent(lang).sections.filter((s) => s.nav);
  return [
    ...nav.map((s, i) => ({
      keys: [String(i + 1)],
      label: t.goTo(s.label),
      codes: [`Digit${i + 1}`, `Numpad${i + 1}`],
      run: () => scrollToTarget(`#${s.id}`),
    })),
    { keys: ["H"], label: t.top, codes: ["KeyH"], run: () => scrollToTarget("top") },
    { keys: ["T"], label: t.theme, codes: ["KeyT"], run: toggleTheme },
  ];
}

function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

function Kbd({ children }: { children: string }) {
  return (
    <kbd className="inline-flex min-w-7 items-center justify-center rounded-[5px] border border-strong bg-canvas px-2 py-1 font-mono text-xs text-fg">
      {children}
    </kbd>
  );
}

const iconButton =
  "size-11 shrink-0 items-center justify-center rounded-md text-fg/80 transition-colors hover:bg-panel hover:text-fg";

/** Bouton « Raccourcis » + boîte de dialogue + écoute globale du clavier. */
export function Shortcuts({ lang }: { lang: Locale }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const ui = getUi(lang);
  const t = ui.shortcuts;
  const SHORTCUTS = useMemo(() => shortcutsFor(lang), [lang]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target)) return;
      const d = dialog.current;

      if (e.key === "?") {
        e.preventDefault();
        if (d?.open) d.close();
        else d?.showModal();
        return;
      }
      const shortcut = SHORTCUTS.find((s) => s.codes.includes(e.code));
      if (!shortcut) return;
      e.preventDefault();
      if (d?.open) d.close();
      shortcut.run();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [SHORTCUTS]);

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        title={t.button}
        className={`${iconButton} hidden lg:inline-flex`}
      >
        <span className="sr-only">{t.title}</span>
        <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="2.5" y="6" width="19" height="12" rx="2" />
          <path
            d="M6 9.5h.01M9 9.5h.01M12 9.5h.01M15 9.5h.01M18 9.5h.01M6 12.5h.01M18 12.5h.01M9 12.5h6M7.5 15h9"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="raccourcis-titre"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto w-[min(92vw,28rem)] rounded-lg border border-rule bg-panel p-0 text-fg backdrop:bg-transparent"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-6">
            <h2 id="raccourcis-titre" className="font-display text-2xl font-semibold tracking-tight">
              {t.title}
            </h2>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="-mt-1 -mr-2 rounded-md px-3 py-1.5 text-sm text-muted hover:text-fg"
            >
              {ui.close}
            </button>
          </div>

          <dl className="mt-6 divide-y divide-rule border-y border-rule">
            {SHORTCUTS.map((s) => (
              <div key={s.label} className="flex items-center justify-between gap-6 py-3">
                <dt className="text-fg/85">{s.label}</dt>
                <dd className="flex gap-1.5">
                  {s.keys.map((k) => (
                    <Kbd key={k}>{k}</Kbd>
                  ))}
                </dd>
              </div>
            ))}
            <div className="flex items-center justify-between gap-6 py-3">
              <dt className="text-fg/85">{t.toggleList}</dt>
              <dd>
                <Kbd>?</Kbd>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-6 py-3">
              <dt className="text-fg/85">{t.closeWindow}</dt>
              <dd>
                <Kbd>{t.esc}</Kbd>
              </dd>
            </div>
          </dl>
        </div>
      </dialog>
    </>
  );
}

/** Bouton thème clair / sombre (l'icône suit le thème actif, sans attendre React). */
export function ThemeToggle({ lang }: { lang: Locale }) {
  const t = getUi(lang).shortcuts;
  return (
    <button type="button" onClick={toggleTheme} title={t.themeButton} className={`${iconButton} inline-flex`}>
      <span className="sr-only">{t.theme}</span>
      {/* Soleil (affiché en thème sombre) */}
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="size-5 light:hidden"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
      </svg>
      {/* Lune (affichée en thème clair) */}
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="hidden size-5 light:block"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      >
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
    </button>
  );
}
