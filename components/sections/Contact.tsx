"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Check, CheckCircle2, Copy, Download, Loader2, Mail, Send } from "lucide-react";
import { useState, type SubmitEvent } from "react";
import { site } from "@/lib/site";
import { asset } from "@/lib/paths";
import { Accent, LinkedInIcon } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Messages are delivered to the inbox in `site.email` by FormSubmit (formsubmit.co), a free
 * form-to-email service: no backend or API key. The very first submission sends a one-time
 * activation email to that inbox; click its link once and every later message arrives directly.
 * Optional: after activating, FormSubmit gives a random alias. Put it in `site.formEndpoint`
 * so your address isn't visible in the page code.
 */
export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  const onSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const honey = (form.elements.namedItem("_honey") as HTMLInputElement | null)?.value;
    if (honey) return; // a bot filled the hidden field
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${site.formEndpoint || site.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          _subject: `Portfolio message from ${name.trim()}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (res.ok && String(data.success) === "true") {
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable: the address is visible on screen */
    }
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
              <div className="flex items-stretch gap-2">
                <a
                  href={`mailto:${site.email}`}
                  className="group flex min-w-0 flex-1 items-center justify-between gap-4 rounded-2xl border border-line bg-surface/70 p-5 transition-colors hover:border-accent/50"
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
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? "Email address copied" : "Copy email address"}
                  className="flex w-16 shrink-0 flex-col items-center justify-center gap-1 rounded-2xl border border-line bg-surface/70 text-[10px] text-muted transition-colors hover:border-accent/50 hover:text-fg"
                >
                  {copied ? <Check className="size-4 text-success" /> : <Copy className="size-4" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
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
                href={asset(site.resumePath)}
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
                    src={asset(site.character.contact)}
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
              <p className="mt-1 text-sm text-muted">It goes straight to my inbox, and I&apos;ll reply to the email you give.</p>
              {/* Honeypot: hidden from people, tempting for bots */}
              <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <div className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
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
                      className="mt-1.5 w-full rounded-xl border border-line bg-bg/70 px-4 py-3 text-base text-fg outline-none transition-colors focus:border-accent/60 sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="text-xs font-medium text-fg-soft">
                      Your email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      maxLength={200}
                      className="mt-1.5 w-full rounded-xl border border-line bg-bg/70 px-4 py-3 text-base text-fg outline-none transition-colors focus:border-accent/60 sm:text-sm"
                    />
                  </div>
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
                    className="mt-1.5 w-full resize-y rounded-xl border border-line bg-bg/70 px-4 py-3 text-base text-fg outline-none transition-colors focus:border-accent/60 sm:text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-fg text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-white disabled:opacity-60"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      <Send className="size-4" /> Send message
                    </>
                  )}
                </button>
                <div aria-live="polite" className="min-h-5 text-sm">
                  {status === "sent" && (
                    <p className="flex items-center gap-2 text-success">
                      <CheckCircle2 className="size-4" /> Thanks! Your message is on its way. I&apos;ll get back to you soon.
                    </p>
                  )}
                  {status === "error" && (
                    <p className="text-danger">
                      Sorry, that didn&apos;t go through. Please email me directly at{" "}
                      <a href={`mailto:${site.email}`} className="underline underline-offset-2">
                        {site.email}
                      </a>
                      .
                    </p>
                  )}
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
