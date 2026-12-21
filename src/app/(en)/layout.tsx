import { RootShell, rootMetadata, rootViewport } from "@/app/_shell/RootShell";

export const metadata = rootMetadata("en");
export const viewport = rootViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
