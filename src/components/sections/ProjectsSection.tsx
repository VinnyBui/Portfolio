import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCarousel from "@/components/features/ProjectCarousel";
import { projects } from "@/lib/projectsData";

export default function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-12 py-[clamp(72px,10vw,136px)]">
      <div className="mx-auto mb-[clamp(28px,4vw,48px)] flex max-w-[1120px] flex-wrap items-baseline justify-between gap-x-6 gap-y-3 px-5">
        <SectionHeading className="text-[clamp(44px,6vw,72px)]">Projects</SectionHeading>
        <div data-reveal>
          <Link
            href="/projects"
            className="reveal-up inline-block border-b border-rule/40 pb-0.5 text-base no-underline transition-colors [@media(hover:hover)]:hover:border-rule"
          >
            View all projects <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      {projects.length > 0 ? (
        <ProjectCarousel projects={projects} />
      ) : (
        <p className="mx-auto max-w-[1120px] px-5 text-soft">New projects are on the way.</p>
      )}
    </section>
  );
}
