import { ProjectView, projectMetadata, projectParams } from "@/views/ProjectView";

// Une page statique par projet, générée au build ; aucune autre adresse n'existe.
export const dynamicParams = false;

export function generateStaticParams() {
  return projectParams("fr");
}

export async function generateMetadata({ params }: PageProps<"/projets/[slug]">) {
  const { slug } = await params;
  return projectMetadata("fr", slug);
}

export default async function ProjectPage({ params }: PageProps<"/projets/[slug]">) {
  const { slug } = await params;
  return <ProjectView lang="fr" slug={slug} />;
}
