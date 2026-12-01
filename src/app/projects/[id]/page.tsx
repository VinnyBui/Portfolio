import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projectsData";
import ProjectContent from "@/components/sections/ProjectContent";
import RevealOnScroll from "@/components/features/RevealOnScroll";

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return { title: "Project not found | Vinh Bui" };
  const title = `${project.name} | Vinh Bui`;
  return {
    title,
    description: project.demoDescription,
    openGraph: { title, description: project.demoDescription, url: `/projects/${project.id}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) notFound();

  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : undefined;

  return (
    <>
      <RevealOnScroll />
      <ProjectContent project={projects[index]} next={next} />
    </>
  );
}
