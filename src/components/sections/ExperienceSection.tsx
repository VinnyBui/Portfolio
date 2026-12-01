import SectionHeading from "@/components/ui/SectionHeading";
import { experienceData } from "@/lib/experienceData";

const shortPeriod = (period: string) =>
  period
    .replace(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/g, (m) => m.slice(0, 3))
    .replace(/\s+-\s+/, " – ");

export default function ExperienceSection() {
  const jobs = experienceData.flatMap((year) => year.experiences);

  return (
    <section id="experience-section" className="scroll-mt-12 py-[clamp(72px,10vw,136px)]">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-x-12 gap-y-8 px-5 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <SectionHeading className="text-[clamp(44px,6vw,72px)]">Experience</SectionHeading>

        <ol className="min-w-0 border-b border-rule/20">
          {jobs.map((job) => (
            <li
              key={`${job.company}-${job.role}`}
              data-reveal
              className="reveal-line relative grid grid-cols-1 gap-x-10 gap-y-3 py-7 before:absolute before:inset-x-0 before:top-0 before:h-px before:origin-left before:bg-rule/20 md:grid-cols-[minmax(0,3fr)_minmax(0,5fr)]"
            >
              <div className="reveal-up min-w-0">
                <h3 className="font-serif text-[30px] leading-[1.1]">{job.role}</h3>
                <p className="mt-1.5">{job.company}</p>
                <p className="mt-0.5 text-sm tabular-nums text-soft">{shortPeriod(job.period)}</p>
              </div>
              <div className="reveal-up min-w-0" style={{ "--i": 1 } as React.CSSProperties}>
                {job.description && <p className="mb-3 text-base">{job.description}</p>}
                {job.responsibilities.length > 0 && (
                  <ul className="list-disc space-y-2 pl-[18px] text-base marker:text-soft">
                    {job.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
