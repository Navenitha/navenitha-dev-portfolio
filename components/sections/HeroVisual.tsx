"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

type Node = { id: string; label: string; sub: string; x: number; y: number; tone: "accent" | "violet" | "neutral" };

const nodes: Node[] = [
  { id: "mobile", label: "Mobile", sub: "React Native", x: 90, y: 90, tone: "neutral" },
  { id: "web", label: "Web", sub: "Next.js · React", x: 90, y: 300, tone: "neutral" },
  { id: "api", label: "API", sub: "Spring Boot", x: 270, y: 195, tone: "accent" },
  { id: "auth", label: "Auth", sub: "JWT · RBAC", x: 270, y: 50, tone: "neutral" },
  { id: "db", label: "Data", sub: "PostgreSQL", x: 450, y: 110, tone: "neutral" },
  { id: "queue", label: "Events", sub: "RabbitMQ", x: 450, y: 280, tone: "neutral" },
  { id: "ai", label: "AI", sub: "Python services", x: 270, y: 345, tone: "violet" },
];

const edges: [string, string][] = [
  ["mobile", "api"],
  ["web", "api"],
  ["api", "auth"],
  ["api", "db"],
  ["api", "queue"],
  ["api", "ai"],
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

function edgePath(a: Node, b: Node) {
  const mx = (a.x + b.x) / 2;
  return `M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
}

/**
 * Abstract system map used as the hero visual. Packets travel between
 * clients, the API and supporting services. Hover/focus a node to trace its connections.
 */
export function HeroVisual() {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<string | null>(null);

  const isLit = (a: string, b: string) => !hover || hover === a || hover === b;

  return (
    <div className="relative aspect-[540/400] w-full select-none">
      <div
        className="absolute inset-[8%] rounded-full bg-[radial-gradient(closest-side,var(--accent-soft),transparent)] blur-2xl"
        aria-hidden
      />
      <svg
        viewBox="0 0 540 400"
        className="relative h-full w-full overflow-visible"
        role="img"
        aria-label="Illustration of a software system: mobile and web clients connect to a Spring Boot API, which connects to authentication, a PostgreSQL database, an event broker and AI services."
      >
        <defs>
          <linearGradient id="edge-grad" x1="0" x2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.15" />
            <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="var(--violet)" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {edges.map(([a, b], i) => {
          const d = edgePath(byId[a], byId[b]);
          const lit = isLit(a, b);
          return (
            <g key={`${a}-${b}`} style={{ opacity: lit ? 1 : 0.18, transition: "opacity 300ms" }}>
              <path d={d} fill="none" stroke="var(--line-strong)" strokeWidth={1} />
              <motion.path
                d={d}
                fill="none"
                stroke="url(#edge-grad)"
                strokeWidth={1.5}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, delay: 0.3 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              />
              {!reduce && (
                <circle r={2.6} fill={b === "ai" ? "var(--violet)" : "var(--accent-strong)"}>
                  <animateMotion
                    dur={`${2.8 + (i % 3) * 0.7}s`}
                    begin={`${1.6 + i * 0.35}s`}
                    repeatCount="indefinite"
                    path={d}
                    keyPoints={i % 2 ? "1;0" : "0;1"}
                    keyTimes="0;1"
                    calcMode="linear"
                  />
                </circle>
              )}
            </g>
          );
        })}

        {nodes.map((n, i) => {
          const isApi = n.id === "api";
          const w = isApi ? 128 : 112;
          const h = isApi ? 56 : 46;
          const stroke = n.tone === "accent" ? "var(--accent)" : n.tone === "violet" ? "var(--violet)" : "var(--line-strong)";
          const dim = hover && hover !== n.id && !edges.some(([a, b]) => (a === hover && b === n.id) || (b === hover && a === n.id));
          return (
            <motion.g
              key={n.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: dim ? 0.35 : 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.07 }}
              style={{ transformOrigin: `${n.x}px ${n.y}px` }}
              onMouseEnter={() => setHover(n.id)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(n.id)}
              onBlur={() => setHover(null)}
              tabIndex={0}
              aria-label={`${n.label}: ${n.sub}`}
              className="outline-none"
            >
              <rect
                x={n.x - w / 2}
                y={n.y - h / 2}
                width={w}
                height={h}
                rx={12}
                fill="var(--surface)"
                stroke={stroke}
                strokeOpacity={n.tone === "neutral" ? 1 : 0.7}
                strokeWidth={hover === n.id ? 1.6 : 1}
              />
              <circle cx={n.x - w / 2 + 14} cy={n.y - (isApi ? 8 : 6)} r={3} fill={n.tone === "violet" ? "var(--violet)" : "var(--accent)"} />
              <text
                x={n.x - w / 2 + 24}
                y={n.y - (isApi ? 4 : 2)}
                fill="var(--fg)"
                fontSize={isApi ? 13 : 12}
                fontWeight={600}
                fontFamily="var(--font-sans)"
              >
                {n.label}
              </text>
              <text x={n.x - w / 2 + 14} y={n.y + (isApi ? 16 : 13)} fill="var(--muted)" fontSize={10} fontFamily="var(--font-mono)">
                {n.sub}
              </text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
