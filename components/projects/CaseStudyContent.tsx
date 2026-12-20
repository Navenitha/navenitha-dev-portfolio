"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import type { CaseStudySection, Project } from "@/lib/types";
import { LayerDiagram } from "./LayerDiagram";
import { CaseStudyToc } from "./CaseStudyToc";

function Section({ s, index, project, showDiagram }: { s: CaseStudySection; index: number; project: Project; showDiagram: boolean }) {
  return (
    <section id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28 border-t border-line py-10 first:border-0 first:pt-0">
      <p className="font-mono text-[11px] text-faint">{String(index + 1).padStart(2, "0")}</p>
      <h2 id={`${s.id}-h`} className="mt-2 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
        {s.title}
      </h2>
      {s.body.length > 0 && (
        <div className="mt-5 space-y-4 text-[16.5px] leading-[1.75] text-fg-soft">
          {s.body.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
      )}
      {s.bullets && (
        <ul className="mt-5 space-y-3">
          {s.bullets.map((b) => (
            <li key={b} className="flex gap-3 text-[15.5px] leading-relaxed text-fg-soft">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
              {b}
            </li>
          ))}
        </ul>
      )}
      {showDiagram && project.architecture && (
        <LayerDiagram
          layers={project.architecture}
          caption="Simplified illustration of how the main layers relate. Not a production architecture diagram."
        />
      )}
    </section>
  );
}

export function CaseStudyContent({ project }: { project: Project }) {
  const tabs = useMemo(() => project.tabs ?? [], [project.tabs]);
  const [active, setActive] = useState(tabs[0] ?? "");

  // Allow deep links like /projects/ocare#security
  useEffect(() => {
    if (!tabs.length) return;
    const fromHash = () => {
      const h = decodeURIComponent(window.location.hash.slice(1)).toLowerCase();
      const match = tabs.find((t) => t.toLowerCase() === h);
      if (match) setActive(match);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [tabs]);

  const diagramAfter =
    project.sections.find((s) => s.id === "architecture" || s.id === "workflow")?.id ?? project.sections[0]?.id;

  if (!tabs.length) {
    return (
      <div className="mt-20 grid gap-12 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <CaseStudyToc sections={project.sections.map((s) => ({ id: s.id, title: s.title }))} />
        </aside>
        <div className="min-w-0 lg:col-span-8 lg:col-start-5">
          {project.sections.map((s, i) => (
            <Section key={s.id} s={s} index={i} project={project} showDiagram={s.id === diagramAfter} />
          ))}
        </div>
      </div>
    );
  }

  const shown = project.sections.filter((s) => s.tab === active);

  return (
    <div className="mt-16">
      <div
        role="tablist"
        aria-label={`${project.name} case study sections`}
        className="scrollbar-none sticky top-16 z-20 -mx-5 flex gap-1 overflow-x-auto border-b border-line bg-bg/80 px-5 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-2xl sm:border sm:px-2"
        onKeyDown={(e) => {
          const i = tabs.indexOf(active);
          const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
          if (!step) return;
          e.preventDefault();
          const next = tabs[(i + step + tabs.length) % tabs.length];
          setActive(next);
          document.getElementById(`cs-tab-${next}`)?.focus();
        }}
      >
        {tabs.map((t) => {
          const selected = t === active;
          return (
            <button
              key={t}
              id={`cs-tab-${t}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls="cs-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => {
                setActive(t);
                history.replaceState(null, "", `#${t.toLowerCase()}`);
              }}
              className={`relative min-h-10 shrink-0 rounded-xl px-4 text-sm transition-colors ${
                selected ? "text-fg" : "text-muted hover:text-fg"
              }`}
            >
              {selected && (
                <motion.span
                  layoutId="cs-tab"
                  className="absolute inset-0 rounded-xl border border-accent/40 bg-accent-soft"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{t}</span>
            </button>
          );
        })}
      </div>

      <div id="cs-panel" role="tabpanel" aria-labelledby={`cs-tab-${active}`} className="mx-auto mt-12 max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {shown.map((s, i) => (
              <Section key={s.id} s={s} index={i} project={project} showDiagram={s.id === "architecture"} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
