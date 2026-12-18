import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { profile, site } from "@/data/cv";
import { themeBootScript } from "@/lib/theme";
import { PageTransitions } from "@/components/PageTransitions";

const grotesk = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });

const title = `${profile.fullName} - ${profile.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s - ${profile.firstName} ${profile.lastName}` },
  description: profile.seoDescription,
  applicationName: `${profile.firstName} ${profile.lastName}`,
  authors: [{ name: profile.fullName, url: site.url }],
  creator: profile.fullName,
  keywords: [
    "Architecte solution",
    "Architecte logiciel",
    "Software Solution Architect",
    "Java",
    "Spring Boot",
    "Architecture hexagonale",
    "Fintech",
    "Chef de projet IT",
    "Abidjan",
    "Côte d'Ivoire",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: site.locale,
    url: "/",
    siteName: profile.fullName,
    title,
    description: profile.seoDescription,
    firstName: profile.firstName,
    lastName: profile.lastName,
  },
  twitter: { card: "summary_large_image", title, description: profile.seoDescription },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f4f0" },
    { media: "(prefers-color-scheme: dark)", color: "#111315" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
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
