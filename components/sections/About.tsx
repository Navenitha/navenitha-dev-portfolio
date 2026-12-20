import { Briefcase, GraduationCap, Rocket, Workflow } from "lucide-react";
import { Accent, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { roles, education } from "@/lib/profile";

const layers = [
  { label: "Mobile", value: "React Native · Expo" },
  { label: "Frontend", value: "React · Next.js · TypeScript" },
  { label: "Backend", value: "Java · Spring Boot · REST" },
  { label: "Data", value: "PostgreSQL · JPA · Hibernate" },
  { label: "AI", value: "AI integration · Python · OpenCV" },
];

export function About() {
  const current = roles.find((r) => r.current) ?? roles[0];
  const facts = [
    { icon: Briefcase, k: "Currently", v: `${current.title}, ${current.company}` },
    { icon: GraduationCap, k: "Education", v: `BCS (Software Engineering) (Hons.), UNITEN${education.date ? ` · ${education.date}` : ""}` },
    { icon: Rocket, k: "Shipped", v: "Personally submitted O'Care v1.1 to Google Play & the App Store" },
    { icon: Workflow, k: "Also do", v: "Requirements analysis, specs & workflow planning" },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="about-title"
          index="03"
          eyebrow="About"
          title={
            <>
              Building software <Accent>with purpose.</Accent>
            </>
          }
        />

        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-6 md:col-start-4 lg:col-span-5 lg:col-start-4">
            <div className="space-y-5 text-[17px] leading-[1.75] text-fg-soft">
              <p>
                I&apos;m a Software Engineer with a degree in Computer Science (Software Engineering) from Universiti
                Tenaga Nasional, and I&apos;ve worked on real applications across the stack —
                from React Native mobile apps to Java and Spring Boot services backed by PostgreSQL.
              </p>
              <p>
                Most of my work sits where the layers meet: building mobile and web screens, implementing the APIs and
                business logic behind them, and integrating AI capabilities into practical products. I&apos;ve also
                worked on the less visible parts — analysing requirements, writing technical specifications and planning
                workflows before a line of code is written.
              </p>
              <p>
                I like understanding a problem properly before solving it, and I treat learning as part of the job —
                through hands-on work and structured programmes in cloud, data engineering and AI.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-3 lg:col-span-4 lg:col-start-9">
            <div className="rounded-2xl border border-line bg-surface/70 p-5 shadow-card">
              <p className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">Engineering surface</p>
              <ul className="mt-4 space-y-3" aria-label="Areas of work across the stack">
                {layers.map((l) => (
                  <li key={l.label} className="border-b border-line pb-3 last:border-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[13px] font-medium text-fg">{l.label}</span>
                      <span className="truncate font-mono text-[10.5px] text-muted">{l.value}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <dl className="mt-6 space-y-4 border-t border-line pt-5">
                {facts.map(({ icon: Icon, k, v }) => (
                  <div key={k} className="flex gap-3">
                    <Icon className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                    <div>
                      <dt className="font-mono text-[10px] tracking-wider text-faint uppercase">{k}</dt>
                      <dd className="mt-0.5 text-[13px] leading-snug text-fg-soft">{v}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
