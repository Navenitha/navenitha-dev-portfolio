"use client";

import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "motion/react";
import { Info } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { metrics, type Metric } from "@/lib/profile";
import { Accent, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

const mergeRate = Math.round(
  ((metrics.find((m) => m.label === "Pull requests merged")?.value ?? 0) /
    (metrics.find((m) => m.label === "Pull requests opened")?.value ?? 1)) *
    100,
);

const groupMeta: Record<Metric["group"], { label: string; dot: string; glow: string }> = {
  delivery: { label: "Delivery", dot: "bg-accent", glow: "from-accent/20" },
  quality: { label: "Quality", dot: "bg-violet", glow: "from-violet/20" },
  scope: { label: "Scope", dot: "bg-cyan", glow: "from-cyan/20" },
};

function Counter({ to, suffix = "", start }: { to: number; suffix?: string; start: boolean }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start || reduce) return;
    const controls = animate(0, to, {
      duration: Math.min(2.2, 0.9 + to / 400),
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [start, to, reduce]);
  return (
    <span className="tabular-nums">
      {(start && reduce ? to : n).toLocaleString("en")}
      {suffix && <span className="text-accent-strong">{suffix}</span>}
    </span>
  );
}

function MergeRing({ start }: { start: boolean }) {
  const opened = metrics.find((m) => m.label === "Pull requests opened")?.value ?? 1;
  const merged = metrics.find((m) => m.label === "Pull requests merged")?.value ?? 0;
  const pct = merged / opened;
  const r = 15;
  const c = 2 * Math.PI * r;
  return (
    <div className="hidden items-center gap-2 sm:flex" aria-label={`${Math.round(pct * 100)}% of opened pull requests merged`}>
      <svg viewBox="0 0 36 36" className="size-9 -rotate-90" aria-hidden>
        <circle cx="18" cy="18" r={r} fill="none" stroke="var(--line-strong)" strokeWidth="3" />
        <motion.circle
          cx="18"
          cy="18"
          r={r}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: start ? c * (1 - pct) : c }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        />
      </svg>
      <span className="font-mono text-[10.5px] leading-tight text-muted">
        {Math.round(pct * 100)}%
        <br />
        of opened
      </span>
    </div>
  );
}

function MetricCard({ m, start, index }: { m: Metric; start: boolean; index: number }) {
  const [open, setOpen] = useState(false);
  const g = groupMeta[m.group];
  const isMerged = m.label === "Pull requests merged";
  return (
    <motion.li
      initial={{ opacity: 0, y: 18 }}
      animate={start ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onBlur={() => setOpen(false)}
        className="group relative flex h-full min-h-[168px] w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/60 p-5 text-left shadow-card backdrop-blur-md transition-colors duration-300 hover:border-line-strong"
      >
        <span
          className={`pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-gradient-to-br ${g.glow} to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
          aria-hidden
        />
        <span className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-wide text-faint uppercase">
            <span className={`size-1.5 rounded-full ${g.dot}`} aria-hidden />
            {g.label}
          </span>
          <Info className="size-3.5 text-faint transition-colors group-hover:text-accent" aria-hidden />
        </span>
        <span className="mt-4 flex items-end justify-between gap-2">
          <span className="text-4xl font-semibold tracking-[-0.04em] text-fg sm:text-[2.6rem]">
            <Counter to={m.value} suffix={m.suffix} start={start} />
          </span>
          {isMerged && <MergeRing start={start} />}
        </span>
        <span className="mt-2 text-[13px] leading-snug text-fg-soft">{m.label}</span>
        {isMerged && <span className="mt-1 font-mono text-[10.5px] text-accent-strong sm:hidden">{mergeRate}% of opened</span>}
        <AnimatePresence initial={false}>
          {open && (
            <motion.span
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="block overflow-hidden"
            >
              <span className="mt-3 block border-t border-line pt-3 text-xs leading-relaxed text-muted">{m.explain}</span>
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </motion.li>
  );
}

export function Impact() {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

  return (
    <section id="impact" aria-labelledby="impact-title" className="relative border-t border-line py-24 sm:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_55%_50%_at_30%_0%,var(--violet-soft),transparent)]"
        aria-hidden
      />
      <div className="container-page relative">
        <SectionHeading
          id="impact-title"
          index="02"
          eyebrow="Engineering impact"
          title={
            <>
              Engineering Impact. <Accent>Beyond Writing Code.</Accent>
            </>
          }
          intro={
            <>
              My personal contributions to <span className="text-fg">O&apos;Care</span> at OC Global Technology. These
              are my own numbers, not company-wide totals, and each one is counted separately. Hover over or tap a card
              to see what it measures.
            </>
          }
        />
        <ul ref={ref} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
          {metrics.map((m, i) => (
            <MetricCard key={m.label} m={m} start={inView} index={i} />
          ))}
        </ul>
        <Reveal>
          <p className="mt-6 text-xs leading-relaxed text-faint">
            Coding tasks with linked commits and completed cards without commits are separate sets of work. Bugs resolved
            and defects reported are separate too: one is what I fixed, the other is what I found.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
