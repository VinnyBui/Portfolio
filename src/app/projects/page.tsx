import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/features/ProjectCard";
import RevealOnScroll from "@/components/features/RevealOnScroll";
import { projects } from "@/lib/projectsData";

const title = "Projects | Vinh Bui";
const description = "Every project Vinh Bui has built, with write-ups of what he did and what was hard.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-[1120px] px-5 pb-24 pt-10">
      <RevealOnScroll />
      <SectionHeading as="h1" className="text-[clamp(56px,9vw,120px)] leading-[0.98]">
        Projects
      </SectionHeading>
      {projects.length > 0 ? (
        <ul className="mt-[clamp(32px,5vw,56px)] grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <li key={project.id} data-reveal className="reveal-up min-w-0">
              <ProjectCard project={project} headingLevel="h2" />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 text-soft">New projects are on the way.</p>
      )}
    </div>
  );
}
