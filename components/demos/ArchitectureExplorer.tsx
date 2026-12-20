"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Database, Layers, KeyRound, LayoutDashboard, Radio, Server, Smartphone, Workflow, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { IllustrativeBadge, Tag } from "@/components/ui/primitives";

type NodeId = "mobile" | "admin" | "api" | "auth" | "jpa" | "db" | "mq" | "ws";

interface ArchNode {
  id: NodeId;
  name: string;
  short: string;
  icon: LucideIcon;
  x: number;
  y: number;
  responsibility: string;
  role: string;
  tech: string[];
  talksTo: string[];
}

const nodes: ArchNode[] = [
  {
    id: "mobile",
    name: "Mobile app",
    short: "React Native",
    icon: Smartphone,
    x: 110,
    y: 120,
    responsibility: "The day-to-day experience for end users: screens, navigation, forms and real-time updates on iOS and Android.",
    role: "Client. Holds no business rules of its own beyond UX — it asks the API to do things and renders the result.",
    tech: ["React Native", "Expo", "TypeScript", "EAS Build"],
    talksTo: ["REST calls to the Spring Boot API with a bearer token", "Subscribes to live topics over WebSocket / STOMP"],
  },
  {
    id: "admin",
    name: "Admin portal",
    short: "Next.js",
    icon: LayoutDashboard,
    x: 110,
    y: 340,
    responsibility: "Management interface for administrators — users, content and operational views.",
    role: "Client. Same API as mobile, but most of its actions need elevated roles.",
    tech: ["Next.js", "React", "TypeScript"],
    talksTo: ["REST calls to the Spring Boot API", "Live updates over WebSocket / STOMP"],
  },
  {
    id: "api",
    name: "REST API",
    short: "Spring Boot",
    icon: Server,
    x: 400,
    y: 230,
    responsibility: "Owns the business logic. Controllers validate requests, services apply the rules, repositories handle persistence.",
    role: "The centre of the system — every client action goes through it, so rules are enforced in one place.",
    tech: ["Java 21", "Spring Boot", "Spring Web", "Spring Data JPA", "Maven"],
    talksTo: ["Asks Auth to verify tokens and roles", "Reads and writes data through Spring Data JPA", "Publishes events to the message broker"],
  },
  {
    id: "auth",
    name: "Auth & RBAC",
    short: "JWT · Roles",
    icon: KeyRound,
    x: 400,
    y: 62,
    responsibility: "Authenticates callers and decides what each role may do before a controller runs.",
    role: "A gate in front of the business logic: unauthenticated → 401, authenticated but not allowed → 403.",
    tech: ["Spring Security", "JWT", "Role-based access control"],
    talksTo: ["Runs as a filter chain inside the API request pipeline"],
  },
  {
    id: "jpa",
    name: "Spring Data JPA",
    short: "Hibernate ORM",
    icon: Layers,
    x: 650,
    y: 190,
    responsibility: "Maps Java objects to database tables and turns repository method calls into SQL.",
    role: "The persistence layer: services ask repositories for data instead of writing SQL by hand.",
    tech: ["Spring Data JPA", "Hibernate", "JPQL"],
    talksTo: ["Called by the service layer through repository interfaces", "Sends SQL to PostgreSQL over JDBC"],
  },
  {
    id: "db",
    name: "PostgreSQL",
    short: "System of record",
    icon: Database,
    x: 650,
    y: 62,
    responsibility: "Durable, relational storage for application data, with versioned schema migrations.",
    role: "Source of truth. Only the API talks to it — clients never query the database directly.",
    tech: ["PostgreSQL", "Hibernate", "Flyway migrations"],
    talksTo: ["Queried by Hibernate on behalf of the API", "Schema changes applied by Flyway migrations"],
  },
  {
    id: "mq",
    name: "Message broker",
    short: "RabbitMQ",
    icon: Workflow,
    x: 650,
    y: 340,
    responsibility: "Decouples work that doesn't need to finish inside a request — notifications, fan-out and background jobs.",
    role: "Lets the API respond quickly and hand off follow-up work reliably.",
    tech: ["RabbitMQ", "AMQP", "STOMP relay"],
    talksTo: ["Receives events published by the API", "Relays messages to WebSocket subscribers"],
  },
  {
    id: "ws",
    name: "Real-time gateway",
    short: "WebSocket · STOMP",
    icon: Radio,
    x: 400,
    y: 400,
    responsibility: "Keeps a live connection open so clients get updates without polling.",
    role: "Push channel from server to clients — complements, not replaces, the REST API.",
    tech: ["WebSocket", "STOMP", "Spring Messaging"],
    talksTo: ["Pushes topic messages to mobile and admin clients", "Fed by the message broker"],
  },
];

const edges: { from: NodeId; to: NodeId; label: string }[] = [
  { from: "mobile", to: "api", label: "REST · JSON" },
  { from: "admin", to: "api", label: "REST · JSON" },
  { from: "api", to: "auth", label: "verify token" },
  { from: "api", to: "jpa", label: "repositories" },
  { from: "jpa", to: "db", label: "SQL · JDBC" },
  { from: "api", to: "mq", label: "publish" },
  { from: "mq", to: "ws", label: "relay" },
  { from: "ws", to: "mobile", label: "STOMP" },
  { from: "ws", to: "admin", label: "STOMP" },
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n])) as Record<NodeId, ArchNode>;
const NW = 150;
const NH = 58;

function path(a: ArchNode, b: ArchNode) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  if (Math.abs(a.y - b.y) < 10 || Math.abs(a.x - b.x) < 10) return `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
  return `M ${a.x} ${a.y} Q ${mx} ${a.y} ${mx} ${my} T ${b.x} ${b.y}`;
}

export function ArchitectureExplorer() {
  const [selected, setSelected] = useState<NodeId>("api");
  const reduce = useReducedMotion();
  const node = byId[selected];
  const connected = (e: (typeof edges)[number]) => e.from === selected || e.to === selected;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-bg/50 lg:col-span-8">
        <div className="bg-grid absolute inset-0" aria-hidden />
        <div className="absolute top-3 left-3 z-10">
          <IllustrativeBadge label="Illustrative architecture" />
        </div>
        <svg viewBox="0 0 800 460" className="relative w-full" role="group" aria-label="Interactive architecture diagram. Select a component to see details.">
          {edges.map((e, i) => {
            const a = byId[e.from];
            const b = byId[e.to];
            const d = path(a, b);
            const on = connected(e);
            return (
              <g key={i} style={{ opacity: on ? 1 : 0.35, transition: "opacity 300ms" }}>
                <path d={d} fill="none" stroke="var(--line-strong)" strokeWidth={1.2} />
                {on && (
                  <path
                    d={d}
                    fill="none"
                    stroke={e.to === "auth" ? "var(--violet)" : "var(--accent)"}
                    strokeWidth={1.6}
                    className={reduce ? "" : "flow-line"}
                  />
                )}
                {on && !reduce && (
                  <circle r={3.5} fill="var(--accent-strong)">
                    <animateMotion dur="1.8s" repeatCount="indefinite" path={d} />
                  </circle>
                )}
                <text
                  x={(a.x + b.x) / 2}
                  y={(a.y + b.y) / 2 - 8}
                  textAnchor="middle"
                  fontSize={10}
                  fontFamily="var(--font-mono)"
                  fill={on ? "var(--fg-soft)" : "var(--faint)"}
                  style={{ paintOrder: "stroke", stroke: "var(--bg)", strokeWidth: 4 }}
                >
                  {e.label}
                </text>
              </g>
            );
          })}

          {nodes.map((n) => {
            const active = n.id === selected;
            const Icon = n.icon;
            return (
              <g
                key={n.id}
                role="button"
                tabIndex={0}
                aria-pressed={active}
                aria-label={`${n.name} (${n.short})`}
                onClick={() => setSelected(n.id)}
                onKeyDown={(ev) => {
                  if (ev.key === "Enter" || ev.key === " ") {
                    ev.preventDefault();
                    setSelected(n.id);
                  }
                }}
                className="cursor-pointer outline-none [&:focus-visible>rect]:stroke-[var(--accent)]"
              >
                <motion.rect
                  x={n.x - NW / 2}
                  y={n.y - NH / 2}
                  width={NW}
                  height={NH}
                  rx={14}
                  fill="var(--surface)"
                  stroke={active ? "var(--accent)" : "var(--line-strong)"}
                  strokeWidth={active ? 2 : 1}
                  animate={{ scale: active ? 1.04 : 1 }}
                  style={{ transformOrigin: `${n.x}px ${n.y}px` }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                />
                {active && (
                  <rect
                    x={n.x - NW / 2 - 5}
                    y={n.y - NH / 2 - 5}
                    width={NW + 10}
                    height={NH + 10}
                    rx={18}
                    fill="none"
                    stroke="var(--accent)"
                    strokeOpacity={0.25}
                  />
                )}
                <foreignObject x={n.x - NW / 2 + 12} y={n.y - 12} width={24} height={24}>
                  <Icon className={`size-[22px] ${active ? "text-accent" : "text-muted"}`} aria-hidden />
                </foreignObject>
                <text x={n.x - NW / 2 + 44} y={n.y - 2} fontSize={13} fontWeight={600} fill="var(--fg)" fontFamily="var(--font-sans)">
                  {n.name}
                </text>
                <text x={n.x - NW / 2 + 44} y={n.y + 14} fontSize={10} fill="var(--muted)" fontFamily="var(--font-mono)">
                  {n.short}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Touch-friendly selector for small screens, where the diagram text is small */}
        <div className="relative flex flex-wrap gap-1.5 border-t border-line bg-surface/70 p-3 lg:hidden">
          {nodes.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => setSelected(n.id)}
              aria-pressed={n.id === selected}
              className={`min-h-9 rounded-full border px-3 text-xs transition-colors ${
                n.id === selected ? "border-accent bg-accent-soft text-accent-strong" : "border-line text-fg-soft"
              }`}
            >
              {n.name}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-surface/70 p-6 shadow-card lg:col-span-4" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={node.id}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl border border-accent/30 bg-accent-soft text-accent">
                <node.icon className="size-5" aria-hidden />
              </span>
              <div>
                <h4 className="font-semibold text-fg">{node.name}</h4>
                <p className="font-mono text-[11px] text-muted">{node.short}</p>
              </div>
            </div>
            <dl className="mt-6 space-y-5 text-sm">
              <div>
                <dt className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">Responsibility</dt>
                <dd className="mt-1.5 leading-relaxed text-fg-soft">{node.responsibility}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">Role in the system</dt>
                <dd className="mt-1.5 leading-relaxed text-fg-soft">{node.role}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">Technologies</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {node.tech.map((t) => (
                    <Tag key={t} tone="accent">
                      {t}
                    </Tag>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">Communicates with</dt>
                <dd className="mt-2">
                  <ul className="space-y-1.5">
                    {node.talksTo.map((t) => (
                      <li key={t} className="flex gap-2 leading-snug text-fg-soft">
                        <span className="mt-1.5 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                        {t}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
