"use client";

import { motion } from "motion/react";
import { Network, Send, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Accent, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { ArchitectureExplorer } from "@/components/demos/ArchitectureExplorer";
import { ApiDemo } from "@/components/demos/ApiDemo";
import { RbacExplorer } from "@/components/demos/RbacExplorer";

const demos = [
  {
    id: "architecture",
    label: "System Architecture",
    icon: Network,
    title: "System architecture explorer",
    blurb:
      "An illustrative architecture built from the technologies and patterns I've worked with — mobile and web clients, a Spring Boot API, auth, PostgreSQL, messaging and real-time delivery. Select any component to see what it does and how it talks to the rest. It is not a copy of any confidential production system.",
  },
  {
    id: "api",
    label: "API Request",
    icon: Send,
    title: "REST API request lifecycle",
    blurb:
      "Pick an endpoint, change the body or the caller's role, and follow the request through the layers of a typical Spring Boot service. Responses are simulated in your browser — nothing is sent to a server.",
  },
  {
    id: "rbac",
    label: "Access Control",
    icon: ShieldCheck,
    title: "Role-based access control explorer",
    blurb:
      "Switch roles and attempt actions to see the three checks a server makes: who are you, what role do you have, and does that role carry the permission this action needs.",
  },
] as const;

type DemoId = (typeof demos)[number]["id"];

export function EngineeringInAction() {
  const [active, setActive] = useState<DemoId>("architecture");
  const demo = demos.find((d) => d.id === active)!;

  return (
    <section id="engineering" aria-labelledby="engineering-title" className="relative border-t border-line py-24 sm:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,var(--accent-soft),transparent)]"
        aria-hidden
      />
      <div className="container-page relative">
        <SectionHeading
          id="engineering-title"
          index="06"
          eyebrow="Interactive architecture"
          title={
            <>
              Inside the <Accent>System.</Accent>
            </>
          }
          intro="How I think about systems: where responsibilities sit, how a request travels, and how access is enforced. Three hands-on demonstrations."
        />

        <Reveal>
          <div role="tablist" aria-label="Engineering demonstrations" className="mb-8 grid grid-cols-3 gap-1 rounded-2xl border border-line bg-surface/60 p-1 sm:inline-grid">
            {demos.map((d) => {
              const selected = d.id === active;
              return (
                <button
                  key={d.id}
                  id={`demo-tab-${d.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`demo-panel`}
                  onClick={() => setActive(d.id)}
                  className={`relative flex min-h-11 flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-[12px] transition-colors sm:flex-row sm:gap-2 sm:px-5 sm:text-[13px] ${
                    selected ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="demo-tab"
                      className="absolute inset-0 rounded-xl border border-line-strong bg-surface-2"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <d.icon className={`relative z-10 size-4 ${selected ? "text-accent" : ""}`} aria-hidden />
                  <span className="relative z-10 text-center leading-tight">{d.label}</span>
                </button>
              );
            })}
          </div>

          <div id="demo-panel" role="tabpanel" aria-labelledby={`demo-tab-${active}`}>
            <div className="mb-6 max-w-3xl">
              <h3 className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">{demo.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{demo.blurb}</p>
            </div>
            {/* Keep all mounted so state persists between tabs; hide inactive ones */}
            <div hidden={active !== "architecture"}>
              <ArchitectureExplorer />
            </div>
            <div hidden={active !== "api"}>
              <ApiDemo />
            </div>
            <div hidden={active !== "rbac"}>
              <RbacExplorer />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
