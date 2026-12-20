"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

/** Vertical timeline rail that fills in as the timeline scrolls through the viewport. */
export function TimelineLine() {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <span ref={ref} className="absolute top-2 bottom-2 left-[7px] w-px bg-line-strong" aria-hidden>
      <motion.span
        className="absolute inset-0 origin-top bg-gradient-to-b from-accent via-violet to-cyan"
        style={{ scaleY: reduce ? 1 : scaleY }}
      />
    </span>
  );
}
