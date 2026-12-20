"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";
import { ProjectMockup } from "@/components/mockups/Mockups";
import { IllustrativeBadge, Tag } from "@/components/ui/primitives";

const tints: Record<string, string> = {
  ocare: "from-accent/25 via-transparent to-violet/10",
  nexus: "from-violet/25 via-transparent to-accent/10",
  lisa: "from-accent/20 via-transparent to-violet/20",
  vision: "from-success/15 via-transparent to-accent/15",
  generic: "from-accent/10 via-transparent to-transparent",
};

export function ProjectCard({ project, index, large = false }: { project: Project; index: number; large?: boolean }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative ${large ? "md:col-span-2" : ""}`}
    >
      <Link
        href={`/projects/${project.slug}`}
        className={`relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface/70 shadow-card transition-colors duration-500 hover:border-line-strong ${
          large ? "md:grid md:grid-cols-12" : ""
        }`}
        aria-label={`${project.name} — ${project.subtitle}. View case study`}
      >
        <div
          className={`relative overflow-hidden border-line bg-bg/60 ${
            large ? "aspect-[16/11] border-b md:col-span-7 md:aspect-auto md:min-h-[380px] md:border-r md:border-b-0" : "aspect-[16/11] border-b"
          }`}
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${tints[project.mockup]}`} aria-hidden />
          <div className="bg-grid absolute inset-0 opacity-60" aria-hidden />
          <div
            className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
            aria-hidden
          >
            <ProjectMockup kind={project.mockup} variant="card" />
          </div>
          <div className="absolute top-4 left-4">
            <IllustrativeBadge label="Recreated mockup" />
          </div>
          <span className="absolute top-4 right-4 font-mono text-[11px] text-faint">{String(index + 1).padStart(2, "0")}</span>
        </div>

        <div className={`flex flex-1 flex-col p-6 sm:p-7 ${large ? "md:col-span-5 md:justify-center md:p-10" : ""}`}>
          <p className="font-mono text-[11px] tracking-wide text-accent uppercase">{project.primaryCategory}</p>
          <h3 className={`mt-3 font-semibold tracking-[-0.03em] text-fg ${large ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
            {project.name}
          </h3>
          <p className="mt-1 text-sm text-fg-soft">{project.subtitle}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">{project.summary}</p>
          {large && (
            <ul className="mt-5 space-y-1.5 text-sm text-fg-soft">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-2.5">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                  {h}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.slice(0, large ? 8 : 5).map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
            {project.tech.length > (large ? 8 : 5) && <Tag>+{project.tech.length - (large ? 8 : 5)}</Tag>}
          </div>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-medium text-fg">
            View Case Study
            <ArrowUpRight className="size-4 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
