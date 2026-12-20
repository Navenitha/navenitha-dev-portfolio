"use client";

import { ArrowUpRight, Download, Mail, Send } from "lucide-react";
import { useState, type SubmitEvent } from "react";
import { site } from "@/lib/site";
import { Accent, LinkedInIcon } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

/**
 * The form opens the visitor's own email app with the message pre-filled (mailto:).
 * No data is sent to a server, so there's no backend, API key or spam surface to secure.
 */
export function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${name.trim() || "your portfolio"}`);
    const body = encodeURIComponent(`${message.trim()}\n\n— ${name.trim()}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line py-24 sm:py-32">
      <div
        className="pointer-events-none absolute bottom-[-30%] left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--accent-soft),transparent)]"
        aria-hidden
      />
      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="flex items-center gap-3 font-mono text-xs tracking-wide text-muted uppercase">
              <span className="text-accent">09</span>
              <span className="h-px w-8 bg-line-strong" aria-hidden />
              Contact
            </p>
            <h2
              id="contact-title"
              className="text-balance-pretty mt-6 text-4xl leading-[1.05] font-semibold tracking-[-0.035em] text-fg sm:text-5xl lg:text-6xl"
            >
              Let&apos;s Build Something <Accent>Meaningful.</Accent>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              I&apos;m always interested in connecting with engineering teams and exploring opportunities to build
              impactful software solutions.
            </p>

            <div className="mt-10 space-y-3">
              <a
                href={`mailto:${site.email}`}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface/70 p-5 transition-colors hover:border-accent/50"
              >
                <span className="flex min-w-0 items-center gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                    <Mail className="size-4" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-wider text-faint uppercase">Email</span>
                    <span className="block truncate text-fg">{site.email}</span>
                  </span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface/70 p-5 transition-colors hover:border-accent/50"
              >
                <span className="flex items-center gap-4">
                  <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                    <LinkedInIcon />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] tracking-wider text-faint uppercase">LinkedIn</span>
                    <span className="block text-fg">Connect on LinkedIn</span>
                  </span>
                </span>
                <ArrowUpRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </a>
              <a
                href={site.resumePath}
                download
                className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface/70 p-5 transition-colors hover:border-accent/50"
              >
                <span className="flex items-center gap-4">
                  <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                    <Download className="size-4" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] tracking-wider text-faint uppercase">Resume</span>
                    <span className="block text-fg">Download PDF</span>
                  </span>
                </span>
                <ArrowUpRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-surface/80 p-6 shadow-card backdrop-blur sm:p-8">
              <p className="text-lg font-semibold tracking-tight text-fg">Send a quick note</p>
              <p className="mt-1 text-sm text-muted">Opens your email app with the message ready to send.</p>
              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="text-xs font-medium text-fg-soft">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    maxLength={100}
                    className="mt-1.5 w-full rounded-xl border border-line bg-bg/70 px-4 py-3 text-sm text-fg outline-none transition-colors focus:border-accent/60"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="text-xs font-medium text-fg-soft">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    maxLength={2000}
                    className="mt-1.5 w-full resize-y rounded-xl border border-line bg-bg/70 px-4 py-3 text-sm text-fg outline-none transition-colors focus:border-accent/60"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-fg text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-white"
                >
                  <Send className="size-4" /> Compose email
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
