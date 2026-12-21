import { RootShell, rootMetadata, rootViewport } from "@/app/_shell/RootShell";

export const metadata = rootMetadata("fr");
export const viewport = rootViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="fr">{children}</RootShell>;
}
