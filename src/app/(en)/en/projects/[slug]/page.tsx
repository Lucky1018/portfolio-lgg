import { ProjectView, projectMetadata, projectParams } from "@/views/ProjectView";

// Une page statique par projet, générée au build ; aucune autre adresse n'existe.
export const dynamicParams = false;

export function generateStaticParams() {
  return projectParams("en");
}

export async function generateMetadata({ params }: PageProps<"/en/projects/[slug]">) {
  const { slug } = await params;
  return projectMetadata("en", slug);
}

export default async function ProjectPage({ params }: PageProps<"/en/projects/[slug]">) {
  const { slug } = await params;
  return <ProjectView lang="en" slug={slug} />;
}
