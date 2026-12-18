import type { ReactNode } from "react";

/**
 * Section éditoriale : le nom de la section dans la marge gauche (comme le
 * cartouche d'un plan), le titre et le contenu sur les colonnes de droite.
 */
export function Section({
  id,
  label,
  title,
  intro,
  children,
  compact = false,
}: {
  id: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  /** Section secondaire : moins d'espace, titre plus petit. */
  compact?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titre`}
      className={`scroll-mt-16 border-t border-rule ${compact ? "py-20 lg:py-28" : "py-24 lg:py-36"}`}
    >
      <div className="wrap">
        <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-10">
          <p className="note pt-2 lg:col-span-3" data-reveal>
            {label}
          </p>
          <div className="lg:col-span-9">
            <h2
              id={`${id}-titre`}
              data-split
              className={compact ? "heading text-[clamp(1.75rem,3vw,2.4rem)]" : "heading"}
            >
              {title}
            </h2>
            {intro && (
              <p className="prose-measure mt-6 text-lg text-muted" data-reveal>
                {intro}
              </p>
            )}
          </div>
        </div>
        <div className={compact ? "mt-12" : "mt-16 lg:mt-24"}>{children}</div>
      </div>
    </section>
  );
}
