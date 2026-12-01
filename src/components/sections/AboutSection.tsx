import SectionHeading from "@/components/ui/SectionHeading";

const FACTS = [
  { label: "Based in", value: "Orange County, CA" },
  { label: "Works with", value: "React, Next.js, TypeScript, Supabase" },
  { label: "Also", value: "Python, AWS, Flutter, Tailwind" },
];

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-12 py-[clamp(72px,10vw,136px)]">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-x-12 gap-y-8 px-5 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <SectionHeading className="text-[clamp(44px,6vw,72px)]">About</SectionHeading>

        <div data-reveal>
          <p className="reveal-up max-w-[22em] text-balance font-serif text-[clamp(26px,3.2vw,36px)] leading-[1.2]">
            I&apos;m a software engineer who builds whole products, from the database schema to the screen.
          </p>
          <p className="reveal-up mt-5 max-w-[60ch] text-[17px] leading-relaxed" style={{ "--i": 1 } as React.CSSProperties}>
            Hello and welcome! My name is Vinh and I&apos;m a software engineer with experience building full-stack web applications. I graduated from California State University, Fullerton with a B.S. in Computer Science and have gained experience working through the full cycle of a product development. I take pride in writing clean, scalable code and have a sharp eye for litte details that help enchants the user experience.
          </p>
          <p className="reveal-up mt-4 max-w-[60ch] text-[17px] leading-relaxed" style={{ "--i": 2 } as React.CSSProperties}>
            Currently, I'm looking for a full-time software engineering role where I can contribute and grow as a developer. I&apos;m particularly interested in roles that involve building frontend applications with React and Next.js, as well as working with databases and backend systems.
          </p>

          <dl className="mt-9 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-rule/20 pt-5 sm:grid-cols-3">
            {FACTS.map((fact, i) => (
              <div key={fact.label} className="reveal-up min-w-0" style={{ "--i": i + 5 } as React.CSSProperties}>
                <dt className="text-xs uppercase tracking-[0.08em] text-soft">{fact.label}</dt>
                <dd className="mt-1">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
