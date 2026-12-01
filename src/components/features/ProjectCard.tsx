import Link from "next/link";
import ProjectShot from "@/components/features/ProjectShot";
import type { Project } from "@/lib/projectsData";
import styles from "./ProjectCard.module.css";

const MAX_CHIPS = 4;

type Props = {
  project: Project;
  headingLevel?: "h2" | "h3";
  tabIndex?: number;
  onFocus?: () => void;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

export default function ProjectCard({ project, headingLevel: Heading = "h3", tabIndex, onFocus, onClick }: Props) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className={styles.card}
      draggable={false}
      tabIndex={tabIndex}
      onFocus={onFocus}
      onClick={onClick}
    >
      <ProjectShot
        src={project.images[0]}
        alt=""
        className="reveal-wipe"
      />
      <div className="flex flex-1 flex-col gap-2.5 px-5 pb-6 pt-5 sm:px-7 sm:pb-7 sm:pt-6">
        <span className="text-xs uppercase tracking-[0.08em] text-cocoa-muted">{project.category}</span>
        <Heading className="font-serif text-[clamp(30px,3.6vw,44px)] font-normal leading-[1.05] [overflow-wrap:anywhere]">
          {project.name}
        </Heading>
        <p className="line-clamp-3 max-w-[52ch] text-base">{project.demoDescription}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-5 gap-y-3 pt-2">
          {project.technologies && project.technologies.length > 0 && (
            <ul className="flex flex-wrap gap-1.5 text-[13px]" aria-label="Technologies">
              {project.technologies.slice(0, MAX_CHIPS).map((tech) => (
                <li key={tech} className="rounded-full border border-cocoa/30 px-2.5 py-0.5">
                  {tech}
                </li>
              ))}
              {project.technologies.length > MAX_CHIPS && (
                <li className="px-1 py-0.5 text-cocoa-muted">
                  +{project.technologies.length - MAX_CHIPS}
                  <span className="sr-only"> more</span>
                </li>
              )}
            </ul>
          )}
          <span className="inline-flex items-center gap-2 font-medium">
            View project <span aria-hidden="true" className={styles.arrow}>→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
