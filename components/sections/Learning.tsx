import { BookOpen, Cloud, GraduationCap } from "lucide-react";
import { credentials, credentialTypeLabel, education } from "@/lib/profile";
import { Accent, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export function Learning() {
  return (
    <section id="learning" aria-labelledby="learning-title" className="relative border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="learning-title"
          index="09"
          eyebrow="Education & development"
          title={
            <>
              Continuous <Accent>Learning.</Accent>
            </>
          }
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-3xl border border-line bg-surface/70 p-7 shadow-card sm:p-9">
              <div className="absolute -top-20 -right-20 size-60 rounded-full bg-[radial-gradient(closest-side,var(--accent-soft),transparent)]" aria-hidden />
              <GraduationCap className="relative size-6 text-accent" aria-hidden />
              <p className="relative mt-6 font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
                {credentialTypeLabel[education.type]}
                {education.date ? ` · ${education.date}` : ""}
              </p>
              <h3 className="relative mt-2 text-2xl leading-snug font-semibold tracking-tight text-fg">{education.name}</h3>
              <p className="relative mt-2 text-fg-soft">{education.issuer}</p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-3xl border border-line bg-surface/70 p-7 shadow-card sm:p-9">
              <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">Professional development</p>
              <ul className="mt-5 divide-y divide-line">
                {credentials.map((c) => {
                  const Icon = c.issuer === "PayNet" ? Cloud : BookOpen;
                  return (
                    <li key={c.name} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                      <Icon className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden />
                      <div className="flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <p className="font-medium text-fg">
                            {c.issuer} <span className="text-fg-soft">{c.name}</span>
                          </p>
                          <span className="font-mono text-[10.5px] text-muted">
                            {credentialTypeLabel[c.type]}
                            {c.date ? ` · ${c.date}` : ""}
                          </span>
                        </div>
                        {c.note && <p className="mt-1 text-xs text-muted">{c.note}</p>}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
