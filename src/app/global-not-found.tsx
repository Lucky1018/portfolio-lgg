import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { themeBootScript } from "@/lib/theme";

// Page 404 commune aux deux langues (une adresse inconnue n'a pas de langue sûre).
const grotesk = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Page introuvable - Page not found",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="fr" className={`${grotesk.variable} ${inter.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="min-h-full">
        <main className="wrap flex min-h-svh flex-col justify-center gap-12 py-24">
          <section>
            <p className="note">404</p>
            <h1 className="display mt-4 text-[clamp(2.4rem,6vw,4.6rem)]">Cette page n&apos;existe pas.</h1>
            <p className="mt-4 text-lg text-muted">L&apos;adresse a peut-être changé. Le portfolio reste à portée de clic.</p>
            <Link href="/" className="btn btn-primary mt-8">
              Revenir à l&apos;accueil
            </Link>
          </section>
          <section lang="en" className="border-t border-rule pt-10">
            <h2 className="font-display text-2xl font-semibold tracking-tight">This page does not exist.</h2>
            <p className="mt-3 text-muted">The address may have changed.</p>
            <Link href="/en" className="btn btn-ghost mt-6">
              Go to the English homepage
            </Link>
          </section>
        </main>
      </body>
    </html>
  );
}
