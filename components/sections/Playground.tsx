"use client";

import { AnimatePresence, motion } from "motion/react";
import { Info } from "lucide-react";
import { useState } from "react";
import { Accent, IllustrativeBadge, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { CodeBlock } from "@/components/demos/CodeBlock";
import { AnnouncementComposer } from "@/components/demos/AnnouncementComposer";
import { javaController, javaRequest, javaResponse, javaService, reactComponent } from "@/components/demos/codeSamples";

const javaFiles = [
  {
    name: "AnnouncementController.java",
    code: javaController,
    notes: [
      "@RestController + @RequestMapping define the resource path once for the class.",
      "Constructor injection keeps the controller easy to test.",
      "@Valid triggers bean validation; @PreAuthorize enforces the role on the server.",
      "POST returns 201 Created with a Location header via ResponseEntity.",
    ],
  },
  {
    name: "AnnouncementService.java",
    code: javaService,
    notes: [
      "Business logic lives in the service, not the controller.",
      "@Transactional(readOnly = true) for reads; a write transaction for create.",
      "A missing record throws a domain exception, mapped to 404 by a @RestControllerAdvice.",
      "Entities are mapped to response DTOs before leaving the service.",
    ],
  },
  {
    name: "CreateAnnouncementRequest.java",
    code: javaRequest,
    notes: [
      "A Java record gives an immutable request type with no boilerplate.",
      "Validation constraints sit next to the fields they describe.",
    ],
  },
  {
    name: "AnnouncementResponse.java",
    code: javaResponse,
    notes: ["A separate response DTO keeps the API contract independent from the database model."],
  },
];

export function Playground() {
  const [file, setFile] = useState(0);
  const current = javaFiles[file];

  return (
    <section id="playground" aria-labelledby="playground-title" className="relative border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="playground-title"
          index="06"
          eyebrow="Technical demos"
          title={
            <>
              Explore the <Accent>Engineering.</Accent>
            </>
          }
          intro="Two small, self-contained examples written for this site — one backend, one frontend — showing how I like to structure code."
        />

        {/* Demo 1 — Java */}
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-accent">Demo 01</p>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight text-fg">Spring Boot REST endpoint</h3>
            </div>
            <IllustrativeBadge label="Illustrative · not executed" />
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              <div role="tablist" aria-label="Java files" className="scrollbar-none mb-3 flex gap-1 overflow-x-auto">
                {javaFiles.map((f, i) => (
                  <button
                    key={f.name}
                    role="tab"
                    type="button"
                    aria-selected={i === file}
                    onClick={() => setFile(i)}
                    className={`min-h-9 shrink-0 rounded-lg px-3 font-mono text-[11.5px] transition-colors ${
                      i === file ? "bg-surface-2 text-fg ring-1 ring-line-strong" : "text-muted hover:text-fg"
                    }`}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <CodeBlock code={current.code} language="java" filename={current.name} />
                </motion.div>
              </AnimatePresence>
            </div>
            <aside className="rounded-2xl border border-line bg-surface/70 p-6 shadow-card lg:col-span-4" aria-label="Code explanation">
              <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">What to notice</p>
              <ul className="mt-4 space-y-3.5">
                {current.notes.map((n) => (
                  <li key={n} className="flex gap-3 text-sm leading-relaxed text-fg-soft">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                    {n}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex gap-2.5 rounded-xl border border-line bg-bg/50 p-3 text-xs leading-relaxed text-muted">
                <Info className="mt-0.5 size-3.5 shrink-0 text-violet" aria-hidden />
                Written for this portfolio as a teaching example. It is valid Spring Boot 3 code but isn&apos;t run on this
                site, and isn&apos;t taken from any employer&apos;s codebase.
              </div>
            </aside>
          </div>
        </Reveal>

        {/* Demo 2 — React */}
        <Reveal className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-accent">Demo 02</p>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight text-fg">React + TypeScript component</h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-2.5 py-1 font-mono text-[10px] tracking-wide text-success uppercase">
              <span className="size-1.5 rounded-full bg-success" aria-hidden /> Live component
            </span>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <CodeBlock code={reactComponent} language="tsx" filename="AnnouncementComposer.tsx" highlightLines={[7, 8, 9, 11, 12, 14, 15, 16, 17, 18, 19]} />
            </div>
            <div className="flex flex-col gap-4 lg:col-span-5">
              <div className="rounded-2xl border border-line bg-surface/70 p-6 shadow-card">
                <p className="mb-5 font-mono text-[10px] tracking-[0.16em] text-faint uppercase">Try it</p>
                <AnnouncementComposer />
              </div>
              <ul className="space-y-2 text-sm text-fg-soft">
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-accent">State</span> three useState hooks hold the title,
                  audience and posted items.
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-accent">Events</span> onChange updates state; onSubmit
                  validates and adds an item.
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-accent">Derived</span> remaining characters and validity are
                  computed from state, not stored.
                </li>
              </ul>
              <p className="text-xs text-faint">
                This panel runs the same component logic in your browser; the listing leaves out styling classes. Nothing
                is sent anywhere.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
