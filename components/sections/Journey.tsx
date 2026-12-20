import { roles } from "@/lib/profile";
import { Accent, SectionHeading, Tag } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="relative border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="journey-title"
          index="07"
          eyebrow="Experience"
          title={
            <>
              My Professional <Accent>Journey.</Accent>
            </>
          }
        />

        <ol className="relative md:ml-[25%]">
          <span className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-accent via-line-strong to-transparent" aria-hidden />
          {roles.map((r, i) => (
            <li key={`${r.company}-${r.title}`} className="relative pb-14 pl-10 last:pb-0">
              <span
                className={`absolute top-1.5 left-0 grid size-[15px] place-items-center rounded-full border ${
                  r.current ? "border-accent bg-accent-soft" : "border-line-strong bg-bg"
                }`}
                aria-hidden
              >
                <span className={`size-[5px] rounded-full ${r.current ? "bg-accent" : "bg-faint"}`} />
              </span>
              <Reveal delay={i * 0.05}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <p className="font-mono text-xs text-muted">
                    <time>{r.start}</time> — <time>{r.end}</time>
                  </p>
                  {r.current && (
                    <span className="rounded-full border border-accent/30 bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-accent-strong uppercase">
                      Current
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-fg">{r.title}</h3>
                <p className="text-fg-soft">{r.company}</p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{r.summary}</p>
                <ul className="mt-4 max-w-2xl space-y-2">
                  {r.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-fg-soft">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {r.tech.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
