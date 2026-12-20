"use client";

import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { categoryLabels, visibleProjects } from "@/lib/projects";
import type { ProjectCategory } from "@/lib/types";
import { Accent, SectionHeading, Tag } from "@/components/ui/primitives";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";

type Filter = ProjectCategory | "all";
const filters: Filter[] = ["all", "full-stack", "backend", "mobile", "ai-ml"];

export function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const featured = visibleProjects.filter((p) => p.featured);
  const secondary = visibleProjects.filter((p) => !p.featured);
  const shown = featured.filter((p) => filter === "all" || p.categories.includes(filter));
  const shownSecondary = secondary.filter((p) => filter === "all" || p.categories.includes(filter));
  const count = (f: Filter) => visibleProjects.filter((p) => f === "all" || p.categories.includes(f)).length;

  return (
    <section id="work" aria-labelledby="work-title" className="relative border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="work-title"
          index="04"
          eyebrow="Featured projects"
          title={
            <>
              Selected Engineering <Accent>Work.</Accent>
            </>
          }
          intro="Real applications I've contributed to, with case studies covering the problem, the architecture and my part in the work. Visuals are recreated with fictional data — no confidential screens or code."
        />

        <Reveal>
          <div
            role="toolbar"
            aria-label="Filter projects by category"
            className="scrollbar-none -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            <LayoutGroup id="project-filter">
              {filters.map((f) => {
                const active = f === filter;
                return (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(f)}
                    className={`relative inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-[13px] transition-colors ${
                      active ? "border-transparent text-bg" : "border-line text-fg-soft hover:border-line-strong hover:text-fg"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="filter-pill"
                        className="absolute inset-0 rounded-full bg-fg"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10">{categoryLabels[f]}</span>
                    <span className={`relative z-10 font-mono text-[10px] ${active ? "text-bg/60" : "text-faint"}`}>{count(f)}</span>
                  </button>
                );
              })}
            </LayoutGroup>
          </div>
        </Reveal>

        <p className="sr-only" aria-live="polite">
          Showing {shown.length + shownSecondary.length} projects in {categoryLabels[filter]}
        </p>

        <motion.div layout className="grid gap-5 md:grid-cols-2 md:gap-6">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={featured.indexOf(p)} large={i === 0 || (i === shown.length - 1 && i % 2 === 1)} />
            ))}
          </AnimatePresence>
        </motion.div>

        {shown.length === 0 && (
          <p className="rounded-2xl border border-dashed border-line p-10 text-center text-sm text-muted">
            No featured projects in this category yet.
          </p>
        )}

        {shownSecondary.length > 0 && (
          <div className="mt-16">
            <p className="font-mono text-xs tracking-wide text-muted uppercase">More projects</p>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {shownSecondary.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="group flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="font-medium text-fg">{p.name}</p>
                      <p className="text-sm text-muted">{p.subtitle}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {p.tech.slice(0, 4).map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                      <ArrowUpRight className="ml-2 size-4 text-muted transition-colors group-hover:text-accent" />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
