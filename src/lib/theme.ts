// Thème clair / sombre.
// Le choix est mémorisé dans le navigateur ; sans choix, le site suit le réglage du système.

export type Theme = "light" | "dark";

const KEY = "theme";

/**
 * Script exécuté dans <head> avant le premier affichage : applique le thème
 * sans clignotement et signale que JavaScript est actif (classe « js »).
 */
export const themeBootScript = `(function(){var d=document.documentElement;d.classList.add("js");var t;try{t=localStorage.getItem("${KEY}")}catch(e){}if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}d.dataset.theme=t})()`;

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function toggleTheme() {
  const next: Theme = currentTheme() === "light" ? "dark" : "light";
  const apply = () => {
    document.documentElement.dataset.theme = next;
  };
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // Navigation privée : le choix ne sera simplement pas mémorisé.
  }
  // Fondu enchaîné entre les deux thèmes quand le navigateur le permet.
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "startViewTransition" in document) document.startViewTransition(apply);
  else apply();
}
