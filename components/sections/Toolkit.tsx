"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { depthMeta, skillCategories } from "@/lib/profile";
import { visibleProjects } from "@/lib/projects";
import type { SkillDepth } from "@/lib/types";
import { Accent, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

const depthStyle: Record<SkillDepth, string> = {
  applied: "bg-accent",
  familiar: "bg-violet",
  learning: "border border-muted bg-transparent",
};

function DepthDot({ depth }: { depth: SkillDepth }) {
  return <span className={`inline-block size-2 shrink-0 rounded-full ${depthStyle[depth]}`} aria-hidden />;
}

export function Toolkit() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const active = skillCategories.find((c) => c.id === activeId)!;
  const projectSlugs = Array.from(new Set(active.skills.flatMap((s) => s.projects ?? [])));
  const relatedProjects = visibleProjects.filter((p) => projectSlugs.includes(p.slug));

  return (
    <section id="toolkit" aria-labelledby="toolkit-title" className="relative border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="toolkit-title"
          index="08"
          eyebrow="Technical expertise"
          title={
            <>
              My Engineering <Accent>Toolkit.</Accent>
            </>
          }
          intro="Grouped by where they sit in a system. Not every tool carries the same depth, so each one is marked honestly by how I've used it."
        />

        <Reveal>
          <div className="mb-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted" aria-label="Legend">
            {(Object.keys(depthMeta) as SkillDepth[]).map((d) => (
              <span key={d} className="inline-flex items-center gap-2">
                <DepthDot depth={d} />
                <span className="font-medium text-fg-soft">{depthMeta[d].label}</span>
                <span className="hidden sm:inline">— {depthMeta[d].description}</span>
              </span>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Category selector */}
            <div
              role="tablist"
              aria-label="Technology categories"
              aria-orientation="vertical"
              className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0"
              onKeyDown={(e) => {
                const idx = skillCategories.findIndex((c) => c.id === activeId);
                const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
                if (!step) return;
                e.preventDefault();
                const next = skillCategories[(idx + step + skillCategories.length) % skillCategories.length];
                setActiveId(next.id);
                document.getElementById(`tab-${next.id}`)?.focus();
              }}
            >
              {skillCategories.map((c) => {
                const selected = c.id === activeId;
                return (
                  <button
                    key={c.id}
                    id={`tab-${c.id}`}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    aria-controls="toolkit-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveId(c.id)}
                    className={`relative flex min-h-11 shrink-0 items-center justify-between gap-4 rounded-xl px-4 py-3 text-left text-sm transition-colors lg:w-full ${
                      selected ? "text-fg" : "text-muted hover:bg-surface-2/50 hover:text-fg"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="toolkit-active"
                        className="absolute inset-0 rounded-xl border border-line-strong bg-surface"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10 font-medium whitespace-nowrap">{c.label}</span>
                    <span className="relative z-10 hidden font-mono text-[11px] text-faint lg:inline">
                      {String(c.skills.length).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Panel */}
            <div
              id="toolkit-panel"
              role="tabpanel"
              aria-labelledby={`tab-${active.id}`}
              className="min-h-[420px] rounded-2xl border border-line bg-surface/70 p-5 shadow-card sm:p-8 lg:col-span-8"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="text-2xl font-semibold tracking-tight text-fg">{active.label}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{active.summary}</p>

                  <ul className="mt-7 divide-y divide-line border-y border-line">
                    {active.skills.map((s) => (
                      <li key={s.name} className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                          <DepthDot depth={s.depth} />
                          <span className="text-[15px] font-medium text-fg">{s.name}</span>
                          <span className="font-mono text-[10px] tracking-wide text-faint uppercase">
                            {depthMeta[s.depth].label}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5 pl-5 sm:justify-end sm:pl-0">
                          {s.note && <span className="text-xs text-muted">{s.note}</span>}
                          {s.projects?.map((slug) => {
                            const p = visibleProjects.find((x) => x.slug === slug);
                            return p ? (
                              <Link
                                key={slug}
                                href={`/projects/${slug}`}
                                className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-fg-soft transition-colors hover:border-accent/50 hover:text-accent-strong"
                              >
                                {p.name}
                              </Link>
                            ) : null;
                          })}
                        </div>
                      </li>
                    ))}
                  </ul>

                  {relatedProjects.length > 0 && (
                    <div className="mt-7">
                      <p className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">Applied in</p>
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {relatedProjects.map((p) => (
                          <Link
                            key={p.slug}
                            href={`/projects/${p.slug}`}
                            className="group flex items-center justify-between rounded-xl border border-line bg-bg/40 px-4 py-3 transition-colors hover:border-accent/50"
                          >
                            <span>
                              <span className="block text-sm font-medium text-fg">{p.name}</span>
                              <span className="block text-xs text-muted">{p.subtitle}</span>
                            </span>
                            <ArrowUpRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
