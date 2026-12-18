import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export 100 % statique (dossier out/) : hébergeable gratuitement partout
  // (Vercel, Netlify, GitHub Pages...).
  output: "export",
  // Requis par l'export statique (pas de serveur d'optimisation d'images).
  images: { unoptimized: true },
  // Cache Components et Partial Prefetching ne sont pas compatibles avec
  // l'export statique (cf. node_modules/next/dist/docs/app/guides/static-exports.md).
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
