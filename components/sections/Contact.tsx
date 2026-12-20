"use client";

import Image from "next/image";
import { motion } from "motion/react";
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
              <span className="text-accent">10</span>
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
              I&apos;m interested in connecting with engineering teams and exploring opportunities to build impactful
              software products across full-stack engineering, mobile applications and AI.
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
            {site.character.contact && (
              <div className="mb-6 flex items-end gap-4">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative shrink-0 rounded-full bg-gradient-to-br from-accent via-violet to-cyan p-[2px] shadow-[0_20px_50px_-20px_rgb(77_141_255/0.6)]"
                >
                  <Image
                    src={site.character.contact}
                    alt={site.character.contactAlt}
                    width={400}
                    height={400}
                    sizes="96px"
                    className="size-20 rounded-full object-cover sm:size-24"
                  />
                </motion.div>
                <motion.p
                  initial={{ opacity: 0, scale: 0.8, x: -8 }}
                  whileInView={{ opacity: 1, scale: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 240, damping: 18, delay: 0.3 }}
                  style={{ transformOrigin: "bottom left" }}
                  className="mb-6 rounded-2xl rounded-bl-sm border border-line-strong bg-elevated/90 px-4 py-2.5 text-sm text-fg shadow-card backdrop-blur-md"
                >
                  Let&apos;s talk about what you&apos;re building.
                </motion.p>
              </div>
            )}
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
