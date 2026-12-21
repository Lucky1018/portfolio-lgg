import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "../globals.css";
import { getContent } from "@/data/content";
import { alternates, paths, type Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { themeBootScript } from "@/lib/theme";
import { PageTransitions } from "@/components/PageTransitions";

const grotesk = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });

/** Image d'aperçu pour LinkedIn, WhatsApp, X… (public/og-fr.png, public/og-en.png ; source : scripts/opengraph-image.tsx). */
export function ogImage(lang: Locale) {
  const { profile } = getContent(lang);
  return { url: `/og-${lang}.png`, width: 1200, height: 630, alt: getUi(lang).seo.ogAlt(profile.fullName, profile.title) };
}

/** Métadonnées communes à toutes les pages d'une langue. */
export function rootMetadata(lang: Locale): Metadata {
  const { profile, site } = getContent(lang);
  const title = `${profile.fullName} - ${profile.title}`;
  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s - ${profile.firstName} ${profile.lastName}` },
    description: profile.seoDescription,
    applicationName: `${profile.firstName} ${profile.lastName}`,
    authors: [{ name: profile.fullName, url: site.url }],
    creator: profile.fullName,
    keywords: getUi(lang).seo.keywords,
    alternates: { canonical: paths.home(lang), languages: alternates((l) => paths.home(l)) },
    openGraph: {
      type: "profile",
      locale: site.locale,
      alternateLocale: getContent(lang === "fr" ? "en" : "fr").site.locale,
      url: paths.home(lang),
      siteName: profile.fullName,
      title,
      description: profile.seoDescription,
      firstName: profile.firstName,
      lastName: profile.lastName,
      images: [ogImage(lang)],
    },
    twitter: { card: "summary_large_image", title, description: profile.seoDescription, images: [ogImage(lang).url] },
    robots: { index: true, follow: true },
  };
}

export const rootViewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f4f0" },
    { media: "(prefers-color-scheme: dark)", color: "#111315" },
  ],
};

/** Mise en page racine (html, polices, thème, transitions), une par langue. */
export function RootShell({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  return (
    <html
      lang={lang}
      className={`${grotesk.variable} ${inter.variable} ${jetbrains.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Avant le premier affichage : applique le thème choisi (sans clignotement)
            et ajoute la classe « js » - les éléments animés ne sont masqués que si
            JavaScript est disponible. */}
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="min-h-full">
        <PageTransitions>{children}</PageTransitions>
      </body>
    </html>
  );
}
