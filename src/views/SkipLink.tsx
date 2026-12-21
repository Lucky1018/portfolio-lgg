import type { Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";

export function SkipLink({ lang }: { lang: Locale }) {
  return (
    <a
      href="#contenu"
      className="sr-only z-[100] rounded-md bg-copper px-4 py-2 font-medium text-on-copper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      {getUi(lang).skipLink}
    </a>
  );
}
