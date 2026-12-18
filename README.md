# Portfolio - Luc GUIGUEMDE

Site personnel construit avec **Next.js 16** (App Router, export statique), **Tailwind CSS 4**, **GSAP 3** et **Lenis**.
Direction artistique « Engineering meets Editorial Design » : graphite, blanc cassé, accent cuivre ;
Space Grotesk (titres), Inter (texte), JetBrains Mono (annotations).

## Lancer le site en local

```powershell
npm install      # une seule fois
npm run dev      # http://localhost:3000
```

## Modifier le contenu

Tout le texte du site se trouve dans **`src/data/cv.ts`** : profil, manifeste, expertise, expériences, projets, formation.
Pas besoin de toucher aux composants pour mettre à jour le contenu.

- **Études de cas** : chaque projet a sa page (`/projets/<slug>`). Remplis les champs `context`, `problem`,
  `objectives`, `solution`, `architecture`, `technologies`, `responsibilities`, `results` : seuls les champs
  renseignés s'affichent. Projets confidentiels : pas de données clients, d'informations bancaires ni d'URL privées.
- **LinkedIn / GitHub** : tableau `socials` (une URL vide n'est pas affichée).
- **Domaines d'expertise** : tableau `expertise` ; `zones` indique la partie du schéma mise en évidence.

## Régénérer le CV PDF

Le CV téléchargeable (`public/cv.pdf`) est produit à partir de la page `/cv`, elle-même alimentée par `src/data/cv.ts`
(sans numéro de téléphone). Après une modification du contenu :

```powershell
npm run dev   # dans un premier terminal
npm run cv    # dans un second : utilise Chrome ou Edge pour imprimer /cv en PDF
```

## Structure

| Fichier | Rôle |
|---|---|
| `src/app/page.tsx` | Assemble les sections de la page d'accueil |
| `src/app/projets/[slug]/page.tsx` | Page d'étude de cas, une par projet (générée au build) |
| `src/app/cv/page.tsx` | Version imprimable du CV (non indexée) |
| `src/app/sitemap.ts`, `robots.ts`, `icon.svg`, `opengraph-image.png` | SEO, favicon, aperçu de partage |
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

## Mettre en ligne

```powershell
npx vercel --prod
```

`npm run build` génère aussi un site 100 % statique dans `out/`, hébergeable sur Netlify ou GitHub Pages.
