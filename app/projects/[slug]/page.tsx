import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProject, visibleProjects } from "@/lib/projects";
import { IllustrativeBadge, Tag } from "@/components/ui/primitives";
import { ProjectMockup } from "@/components/mockups/Mockups";
import { LayerDiagram } from "@/components/projects/LayerDiagram";
import { CaseStudyToc } from "@/components/projects/CaseStudyToc";

export function generateStaticParams() {
  return visibleProjects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.name} — ${p.subtitle}`,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.name} — ${p.subtitle}`, description: p.summary, type: "article" },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = visibleProjects.indexOf(project);
  const next = visibleProjects[(idx + 1) % visibleProjects.length];
  const prev = visibleProjects[(idx - 1 + visibleProjects.length) % visibleProjects.length];
  const diagramAfter =
    project.sections.find((s) => s.id === "architecture" || s.id === "workflow")?.id ?? project.sections[0]?.id;

  return (
    <article className="relative pt-28 pb-24 sm:pt-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[600px] bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,var(--accent-soft),transparent)]"
        aria-hidden
      />
      <div className="container-page relative">
        <Link
          href="/#work"
          className="inline-flex min-h-10 items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="size-4" /> All work
        </Link>

        <header className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-wide text-accent uppercase">Case study · {project.primaryCategory}</p>
            <h1 className="mt-4 text-5xl leading-[1] font-semibold tracking-[-0.045em] text-fg sm:text-7xl">{project.name}</h1>
            <p className="mt-3 text-xl text-fg-soft sm:text-2xl">{project.subtitle}</p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{project.summary}</p>
          </div>
          <dl className="grid content-start gap-5 rounded-2xl border border-line bg-surface/70 p-6 text-sm shadow-card lg:col-span-5">
            <div>
              <dt className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">My role</dt>
              <dd className="mt-1 font-medium text-fg">{project.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">Context</dt>
              <dd className="mt-1 leading-relaxed text-fg-soft">{project.context}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">Technologies</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </dd>
            </div>
          </dl>
        </header>

        <figure className="mt-14">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-bg/60 p-5 sm:p-10">
            <div className="bg-grid absolute inset-0" aria-hidden />
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-violet/10" aria-hidden />
            <div className="relative mb-6 flex justify-between">
              <IllustrativeBadge label="Recreated mockup · fictional data" />
            </div>
            <div className="relative mx-auto max-w-4xl" aria-hidden>
              <ProjectMockup kind={project.mockup} variant="full" />
            </div>
          </div>
          <figcaption className="mt-3 text-xs text-faint">
            Recreated illustration of the {project.name} interface using fictional data. Not a production screenshot.
          </figcaption>
        </figure>

        <div className="mt-20 grid gap-12 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <CaseStudyToc sections={project.sections.map((s) => ({ id: s.id, title: s.title }))} />
          </aside>

          <div className="min-w-0 lg:col-span-8 lg:col-start-5">
            {project.sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28 border-t border-line py-10 first:border-0 first:pt-0">
                <p className="font-mono text-[11px] text-faint">{String(i + 1).padStart(2, "0")}</p>
                <h2 id={`${s.id}-h`} className="mt-2 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
                  {s.title}
                </h2>
                <div className="mt-5 space-y-4 text-[16.5px] leading-[1.75] text-fg-soft">
                  {s.body.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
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
                {s.id === diagramAfter && project.architecture && (
                  <LayerDiagram
                    layers={project.architecture}
                    caption="Simplified illustration of how the main layers relate. Not a production architecture diagram."
                  />
                )}
              </section>
            ))}

            <p className="mt-6 rounded-xl border border-line bg-surface/50 p-4 text-xs leading-relaxed text-muted">
              This case study was written for a public portfolio. It describes the work at a high level and leaves out
              proprietary code, internal systems, business rules and any personal data.
            </p>
          </div>
        </div>

        <nav aria-label="More case studies" className="mt-20 grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
          {[prev, next].map((p, i) =>
            p.slug === project.slug ? null : (
              <Link
                key={`${p.slug}-${i}`}
                href={`/projects/${p.slug}`}
                className={`group rounded-2xl border border-line bg-surface/60 p-6 transition-colors hover:border-accent/50 ${i === 1 ? "sm:text-right" : ""}`}
              >
                <span className={`flex items-center gap-2 font-mono text-[11px] text-muted ${i === 1 ? "sm:justify-end" : ""}`}>
                  {i === 0 ? <ArrowLeft className="size-3.5" /> : null}
                  {i === 0 ? "Previous" : "Next"}
                  {i === 1 ? <ArrowRight className="size-3.5" /> : null}
                </span>
                <span className="mt-2 block text-xl font-semibold tracking-tight text-fg group-hover:text-accent-strong">{p.name}</span>
                <span className="block text-sm text-muted">{p.subtitle}</span>
              </Link>
            ),
          )}
        </nav>
      </div>
    </article>
  );
}
