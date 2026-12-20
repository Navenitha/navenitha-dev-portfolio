"use client";

import { motion } from "motion/react";
import { ArrowDownRight, Download, Mail, Layers, Smartphone, Sparkles } from "lucide-react";
import { site } from "@/lib/site";
import { asset } from "@/lib/paths";
import { Accent, ButtonLink, LinkedInIcon } from "@/components/ui/primitives";
import { HeroVisual } from "./HeroVisual";
import { CharacterStage } from "./CharacterStage";

// Deterministic particle layout (no Math.random, so server and client render the same)
const particles = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 53 + 7) % 100}%`,
  size: 1.5 + (i % 3),
  dur: `${8 + (i % 5) * 2}s`,
  delay: `${(i % 7) * -1.3}s`,
  dx: `${((i % 5) - 2) * 10}px`,
  dy: `${-12 - (i % 4) * 8}px`,
}));

const specialisations = [
  { label: "Full-Stack Engineering", icon: Layers, detail: "Java · Spring Boot · React · Next.js" },
  { label: "Mobile Application Development", icon: Smartphone, detail: "React Native · Expo" },
  { label: "AI Applications", icon: Sparkles, detail: "AI integration · Python" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 lg:pb-24">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_80%_60%_at_60%_30%,black,transparent)]" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[620px] rounded-full bg-[radial-gradient(closest-side,var(--violet-soft),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[-10%] h-[420px] w-[520px] rounded-full bg-[radial-gradient(closest-side,var(--cyan-soft),transparent)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {particles.map((p, i) => (
          <span
            key={i}
            className="particle"
            style={
              {
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
                "--dur": p.dur,
                "--delay": p.delay,
                "--dx": p.dx,
                "--dy": p.dy,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 py-1.5 pr-4 pl-2 font-mono text-[11px] tracking-wide text-fg-soft uppercase backdrop-blur"
          >
            <span className="grid size-5 place-items-center rounded-full bg-accent-soft">
              <span className="size-1.5 rounded-full bg-accent" />
            </span>
            {site.title} — {site.tagline}
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease }}
            className="text-balance-pretty mt-7 text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.045em] text-fg sm:text-6xl lg:text-[4.6rem]"
          >
            Engineering Ideas into <Accent>Intelligent</Accent> Digital Experiences.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            I&apos;m <span className="text-fg">{site.name}</span>, a Software Engineer focused on building full-stack
            applications, mobile experiences and AI-powered solutions. I work across Java, Spring Boot, React Native,
            Next.js and Python, with experience contributing to real-world applications from requirements analysis and
            implementation to testing and production releases.
          </motion.p>

          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } } }}
            className="mt-8 grid gap-2 sm:grid-cols-3"
            aria-label="Specialisations"
          >
            {specialisations.map(({ label, icon: Icon, detail }) => (
              <motion.li
                key={label}
                variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                className="flex items-center gap-3 rounded-xl border border-line bg-surface/50 px-3.5 py-3 backdrop-blur sm:block sm:p-3.5"
              >
                <Icon className="size-4 shrink-0 text-accent" aria-hidden />
                <div>
                  <p className="text-[13px] leading-snug font-medium text-fg sm:mt-2.5">{label}</p>
                  <p className="mt-0.5 font-mono text-[10.5px] text-muted sm:mt-1">{detail}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <ButtonLink href="#work">
              Explore My Work
              <ArrowDownRight className="size-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5" />
            </ButtonLink>
            <ButtonLink href={asset(site.resumePath)} variant="secondary" download>
              <Download className="size-4" /> Download Resume
            </ButtonLink>
            <div className="flex items-center gap-1 sm:ml-2">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg"
              >
                <LinkedInIcon />
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label={`Email ${site.name}`}
                className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg"
              >
                <Mail className="size-4" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative order-first lg:order-none lg:col-span-5"
        >
          {site.character.hero ? (
            <div className="px-4 pt-6 sm:px-10 lg:px-4 lg:pt-8">
              <CharacterStage />
            </div>
          ) : (
            <div className="mx-auto max-w-[560px]">
              <HeroVisual />
              <p className="mt-2 text-center font-mono text-[10px] tracking-wide text-faint uppercase">
                Illustrative system map · hover or tap a node
              </p>
            </div>
          )}
        </motion.div>
      </div>

      <a
        href="#impact"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.2em] text-faint uppercase transition-colors hover:text-fg lg:flex"
        aria-label="Scroll to Engineering Impact section"
      >
        Scroll
        <span className="relative h-8 w-[18px] rounded-full border border-line-strong">
          <span className="scroll-cue absolute top-1.5 left-1/2 h-1.5 w-0.5 -translate-x-1/2 rounded-full bg-accent" />
        </span>
      </a>
    </section>
  );
}
