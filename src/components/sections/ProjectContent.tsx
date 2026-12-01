import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectShot from "@/components/features/ProjectShot";
import type { Project } from "@/lib/projectsData";

type Props = {
  project: Project;
  next?: Project;
};

const realValues = (values: string[]) => values.filter((v) => v.trim() && v !== "N/A");

function StoryBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div
      data-reveal
      className="reveal-up grid grid-cols-1 gap-x-12 gap-y-4 border-t border-rule/20 py-9 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"
    >
      <h2 className="font-serif text-[34px] font-normal leading-[1.1]">{title}</h2>
      <div className="min-w-0 max-w-[62ch]">{children}</div>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2.5 pl-[18px] marker:text-soft">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function ProjectContent({ project, next }: Props) {
  const stack = realValues([
    ...project.techStack.frontend,
    ...project.techStack.backend,
    ...project.techStack.deployment,
  ]);
  const links = [
    { label: "Live site", href: project.overviewLink },
    { label: "GitHub", href: project.githubLink },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));
  const [lead, ...rest] = project.images;
  const gallery = project.media ? project.images : rest;
  const galleryOffset = project.media ? 1 : 2;

  return (
    <div className="mx-auto max-w-[1120px] px-5">
      <div className="pb-11 pt-10">
        <Link href="/projects" className="mb-9 inline-block border-b border-rule/40 text-[15px] no-underline transition-colors [@media(hover:hover)]:hover:border-rule">
          <span aria-hidden="true">←</span> All projects
        </Link>
        <SectionHeading as="h1" className="text-[clamp(48px,8vw,104px)] leading-[0.98] [overflow-wrap:anywhere] [text-wrap:balance]">
          {project.name}
        </SectionHeading>
        <div data-reveal>
          <p className="reveal-up mt-5 max-w-[46ch] text-xl">{project.demoDescription}</p>
          <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-rule/20 pt-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Type", value: project.category },
              { label: "Role", value: project.role.title },
              ...(stack.length ? [{ label: "Stack", value: stack.join(", ") }] : []),
            ].map((item, i) => (
              <div key={item.label} className="reveal-up min-w-0" style={{ "--i": i + 1 } as React.CSSProperties}>
                <dt className="text-xs uppercase tracking-[0.08em] text-soft">{item.label}</dt>
                <dd className="mt-1">{item.value}</dd>
              </div>
            ))}
            {links.length > 0 && (
              <div className="reveal-up min-w-0" style={{ "--i": 4 } as React.CSSProperties}>
                <dt className="text-xs uppercase tracking-[0.08em] text-soft">Links</dt>
                <dd className="mt-1 flex flex-wrap gap-x-4">
                  {links.map((link) => (
                    <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="underline decoration-rule/40 underline-offset-4 [@media(hover:hover)]:hover:decoration-current">
                      {link.label} <span aria-hidden="true">↗</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      <div data-reveal>
        {project.media ? (
          <div className="reveal-wipe relative aspect-video overflow-hidden rounded-[18px] bg-cocoa">
            <video autoPlay loop muted playsInline className="h-full w-full object-cover">
              <source src={project.media} type="video/mp4" />
            </video>
          </div>
        ) : (
          <ProjectShot
            src={lead}
            alt={`${project.name} screenshot`}
            sizes="(min-width: 1120px) 1080px, 100vw"
            priority
            className="reveal-wipe rounded-[18px]"
          />
        )}
      </div>

      <div className="pb-2 pt-8">
        <StoryBlock title="Overview">
          <p>{project.overviewDescription}</p>
        </StoryBlock>
        {project.role.responsibilities.length > 0 && (
          <StoryBlock title="What I built">
            <BulletList items={project.role.responsibilities} />
          </StoryBlock>
        )}
        {project.challenges.length > 0 && (
          <StoryBlock title="Hard parts">
            <BulletList items={project.challenges} />
          </StoryBlock>
        )}
      </div>

      {gallery.length > 0 && (
        <div data-reveal className="grid grid-cols-1 gap-5 py-12 md:grid-cols-2">
          {gallery.map((src, i) => (
            <ProjectShot
              key={src}
              src={src}
              alt={`${project.name} screenshot ${i + galleryOffset}`}
              sizes="(min-width: 768px) 540px, 100vw"
              className="reveal-wipe rounded-[18px]"
            />
          ))}
        </div>
      )}

      {project.futureImprovements.length > 0 && (
        <StoryBlock title="Next">
          <BulletList items={project.futureImprovements} />
        </StoryBlock>
      )}

      {next && (
        <Link
          href={`/projects/${next.id}`}
          className="mt-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-rule/20 pb-20 pt-9 no-underline"
        >
          <span className="text-xs uppercase tracking-[0.08em] text-soft">Next project</span>
          <span className="font-serif text-[clamp(34px,5vw,56px)] leading-[1.05] [overflow-wrap:anywhere]">
            {next.name} <span aria-hidden="true">→</span>
          </span>
        </Link>
      )}
      {!next && <div className="pb-20" />}
    </div>
  );
}
