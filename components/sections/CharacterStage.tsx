"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Code2, Coffee, Database, Hand, Smartphone, Sparkles } from "lucide-react";
import { useRef } from "react";
import { site } from "@/lib/site";
import { asset } from "@/lib/paths";

const chips = [
  { label: "Java · Spring Boot", icon: Coffee, pos: "left-[-6%] top-[14%]", delay: 0.9, float: 0 },
  { label: "React Native", icon: Smartphone, pos: "right-[-8%] top-[26%]", delay: 1.05, float: 1 },
  { label: "Next.js", icon: Code2, pos: "left-[-10%] bottom-[30%]", delay: 1.2, float: 2 },
  { label: "PostgreSQL", icon: Database, pos: "right-[-4%] bottom-[16%]", delay: 1.35, float: 0 },
  { label: "Python · AI", icon: Sparkles, pos: "left-[8%] bottom-[-4%]", delay: 1.5, float: 1 },
];

const symbols = [
  { t: "</>", pos: "left-[4%] top-[-2%]", d: 7 },
  { t: "{ }", pos: "right-[10%] top-[-6%]", d: 9 },
  { t: "=>", pos: "right-[-12%] top-[58%]", d: 8 },
  { t: "@", pos: "left-[-14%] top-[48%]", d: 10 },
];

export function CharacterStage() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 18 });
  const sy = useSpring(my, { stiffness: 120, damping: 18 });
  const rotY = useTransform(sx, [-0.5, 0.5], [-7, 7]);
  const rotX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const shiftX = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const shiftY = useTransform(sy, [-0.5, 0.5], [-8, 8]);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  if (!site.character.hero) return null;

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto w-full max-w-[260px] [perspective:1000px] sm:max-w-[440px]"
    >
      {/* soft glow behind the portrait */}
      <div
        className="absolute inset-[-12%] rounded-full bg-[conic-gradient(from_200deg,var(--accent),var(--violet),var(--cyan),var(--accent))] opacity-25 blur-3xl"
        aria-hidden
      />

      {/* floating code symbols (parallax, decorative) */}
      {symbols.map((s, i) => (
        <motion.span
          key={s.t}
          aria-hidden
          style={reduce ? undefined : { x: shiftX, y: shiftY }}
          className={`absolute ${s.pos} z-0 hidden font-mono text-lg text-accent-strong/50 sm:block`}
        >
          <motion.span
            className="block"
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: s.d, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
          >
            {s.t}
          </motion.span>
        </motion.span>
      ))}

      {/* entrance + idle float */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="relative z-10"
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.div
            style={reduce ? undefined : { rotateX: rotX, rotateY: rotY }}
            className="relative rounded-[2.2rem] bg-gradient-to-br from-accent via-violet to-cyan p-[1.5px] shadow-[0_40px_90px_-30px_rgb(77_141_255/0.55)]"
          >
            <div className="relative overflow-hidden rounded-[2.1rem] bg-surface">
              <Image
                src={asset(site.character.hero)}
                alt={site.character.heroAlt}
                width={800}
                height={800}
                priority
                sizes="(min-width: 1024px) 440px, 80vw"
                className="aspect-square w-full object-cover"
              />
              {/* blend the bottom edge into the card */}
              <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-bg/70 to-transparent" aria-hidden />
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[11px] text-white backdrop-blur-md">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                <span className="sm:hidden">OC Global Technology</span>
                <span className="hidden sm:inline">Full Stack Developer @ OC Global Technology</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* speech bubble */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 18, delay: 1.1 }}
          style={{ transformOrigin: "bottom left" }}
          className="absolute -top-6 right-[-16%] z-20 max-w-[180px] text-[12px] sm:right-[-10%] sm:max-w-[220px] sm:text-[13px] rounded-2xl rounded-bl-sm border border-line-strong bg-elevated/90 px-4 py-3 leading-snug text-fg shadow-card backdrop-blur-md"
        >
          <Hand className="mr-1.5 inline size-3.5 -translate-y-px text-accent-strong" aria-hidden />
          {site.character.greeting}
        </motion.div>
      </motion.div>

      {/* technology chips */}
      {chips.map((c) => (
        <motion.div
          key={c.label}
          aria-hidden
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: c.delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`absolute ${c.pos} z-20 hidden sm:block`}
        >
          <motion.div style={reduce ? undefined : { x: shiftX, y: shiftY }}>
            <motion.div
              animate={reduce ? undefined : { y: [0, c.float % 2 ? 8 : -8, 0] }}
              transition={{ duration: 5 + c.float, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center gap-2 rounded-xl border border-line-strong bg-surface/80 px-3 py-2 text-xs font-medium text-fg shadow-card backdrop-blur-md"
            >
              <c.icon className="size-3.5 text-accent" />
              {c.label}
            </motion.div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
