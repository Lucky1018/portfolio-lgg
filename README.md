# Portfolio - Luc GUIGUEMDE

Site personnel construit avec **Next.js 16** (App Router, export statique), **Tailwind CSS 4**, **GSAP 3** et **Lenis**.
Direction artistique « Engineering meets Editorial Design » : graphite, blanc cassé, accent cuivre ;
Space Grotesk (titres), Inter (texte), JetBrains Mono (annotations).

## Lancer le site en local

```powershell
npm install      # une seule fois
npm run dev      # http://localhost:3000
```

## Langues

Le site existe en français (`/`, `/projets/<slug>`, `/cv`) et en anglais (`/en`, `/en/projects/<slug>`, `/en/cv`).
Le bouton FR / EN de l'en-tête ouvre la même page dans l'autre langue. Les deux versions sont liées pour
les moteurs de recherche (balises hreflang, plan du site).

## Modifier le contenu

Tout le texte du site se trouve dans **`src/data/cv.ts`** (français) : profil, manifeste, expertise, expériences,
projets, formation. **`src/data/cv.en.ts`** en contient la traduction anglaise : les faits (dates, liens, e-mail,
illustrations) viennent de `cv.ts`, seul le texte y est traduit. Après une modification d'un texte en français,
reporte-la en anglais. Les libellés de l'interface (boutons, menus, aide à l'accessibilité) sont dans
**`src/i18n/ui.ts`**. Pas besoin de toucher aux composants pour mettre à jour le contenu.

- **Études de cas** : chaque projet a sa page (`/projets/<slug>`). Remplis les champs `context`, `problem`,
  `objectives`, `solution`, `architecture`, `technologies`, `responsibilities`, `results` : seuls les champs
  renseignés s'affichent. Projets confidentiels : pas de données clients, d'informations bancaires ni d'URL privées.
- **LinkedIn / GitHub** : tableau `socials` (une URL vide n'est pas affichée).
- **Domaines d'expertise** : tableau `expertise` ; `zones` indique la partie du schéma mise en évidence.

## Régénérer le CV PDF

Les CV téléchargeables (`public/cv.pdf` en français, `public/cv-en.pdf` en anglais) sont produits à partir des
pages `/cv` et `/en/cv`, elles-mêmes alimentées par `src/data/cv.ts` et `cv.en.ts` (sans numéro de téléphone).
Après une modification du contenu :

```powershell
npm run dev   # dans un premier terminal
npm run cv    # dans un second : utilise Chrome ou Edge pour imprimer /cv et /en/cv en PDF
```

## Structure

| Fichier | Rôle |
|---|---|
| `src/app/(fr)/…`, `src/app/(en)/en/…` | Pages françaises et anglaises (une mise en page racine par langue) |
| `src/app/_shell/RootShell.tsx` | Mise en page commune : polices, thème, transitions, métadonnées |
| `src/views/HomeView.tsx` | Assemble les sections de la page d'accueil |
| `src/views/ProjectView.tsx` | Page d'étude de cas, une par projet et par langue (générée au build) |
| `src/views/CvView.tsx` | Version imprimable du CV (non indexée) |
| `src/i18n/config.ts` | Langues, adresses de chaque page, passage d'une langue à l'autre |
| `src/i18n/ui.ts` | Textes de l'interface en français et en anglais |
| `src/data/content.ts` | Accès au contenu d'une langue |
| `src/app/sitemap.ts`, `robots.ts`, `icon.svg` | SEO, favicon |
| `public/og-fr.png`, `public/og-en.png` | Aperçus de partage sur les réseaux (source : `scripts/opengraph-image.tsx`) |
| `src/components/Hero.tsx` | Accueil : titre, présentation, boutons |
| `src/components/HeroBackdrop.tsx` | Fond animé de l'accueil (réseau de services) |
| `src/components/SystemDiagram.tsx` | Schéma d'architecture hexagonale de la section Expertise (grand écran, mobile) |
| `src/components/diagramMotion.ts` | Animation du schéma (construction, paquets qui circulent) |
| `src/components/Manifesto.tsx` | « Le métier au centre. La technique autour. » et les principes |
| `src/components/Profile.tsx` | Profil, chiffres clés, démarche |
| `src/components/Expertise.tsx` | Domaines d'expertise reliés au schéma (interactif) |
| `src/components/Experience.tsx` | Frise des expériences |
| `src/components/Projects.tsx` | Projets phares et catalogue |
| `src/components/ProjectFigure.tsx` | Illustrations originales des projets (aucune capture réelle) ; le motif de chaque projet se choisit avec `figure` dans `cv.ts` |
| `src/components/PageTransitions.tsx` | Transition entre les pages : rideau avec le nom de la destination, arrivée en haut ou sur la section visée |
| `src/components/Education.tsx` | Formation, engagement, langues |
| `src/components/Contact.tsx` | Contact, copie de l'adresse, pied de page |
| `src/components/Section.tsx` | Mise en page commune des sections |
| `src/components/Header.tsx` | En-tête, section en cours, menu mobile en bas d'écran |
| `src/components/Shortcuts.tsx` | Raccourcis clavier (touche `?`) et bouton thème |
| `src/components/Ruler.tsx` | Règle graduée : progression de lecture, clic = haut de page |
| `src/components/Tracker.tsx` | Réticule léger qui suit la souris |
| `src/components/motion.tsx` | Apparitions au défilement, titres révélés, Lenis |
| `src/lib/seo.ts` | Données structurées schema.org (ProfilePage / Person) |

Les animations respectent le réglage système « réduire les animations » : tout le contenu s'affiche directement
et le défilement fluide est désactivé (il l'est aussi sur écran tactile).

## Raccourcis clavier

`?` affiche la liste · `1` à `5` : Profil, Expertise, Expérience, Projets, Contact · `H` : haut de page · `T` : thème · `Échap` : fermer.
Les mêmes touches fonctionnent dans la version anglaise.

## Mettre en ligne

```powershell
npx vercel --prod
```

`npm run build` génère aussi un site 100 % statique dans `out/`, hébergeable sur Netlify ou GitHub Pages.
