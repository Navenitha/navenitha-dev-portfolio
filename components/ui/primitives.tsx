import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-all duration-300 ease-[var(--ease-premium)] min-h-11 px-5 select-none disabled:opacity-50";

const variants = {
  primary:
    "bg-fg text-bg hover:bg-accent hover:text-white shadow-[0_8px_30px_-12px_var(--accent)]",
  secondary:
    "border border-line-strong bg-surface/60 text-fg backdrop-blur hover:border-accent/60 hover:bg-accent-soft",
  ghost: "text-fg-soft hover:text-fg hover:bg-surface-2 px-3",
} as const;

type Variant = keyof typeof variants;

export function ButtonLink({
  variant = "primary",
  className = "",
  href,
  external,
  ...props
}: ComponentProps<"a"> & { variant?: Variant; href: string; external?: boolean }) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (external || href.startsWith("mailto:") || href.endsWith(".pdf")) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      />
    );
  }
  return <Link href={href} className={cls} {...(props as Omit<ComponentProps<typeof Link>, "href">)} />;
}

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

export function Tag({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "accent" | "violet" }) {
  const tones = {
    default: "border-line bg-surface-2/60 text-fg-soft",
    accent: "border-accent/25 bg-accent-soft text-accent-strong",
    violet: "border-violet/25 bg-violet-soft text-violet",
  };
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] leading-5 tracking-tight ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  id,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  id: string;
}) {
  return (
    <header className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12">
      <div className="md:col-span-3">
        <p className="flex items-center gap-3 font-mono text-xs tracking-wide text-muted uppercase">
          <span className="text-accent">{index}</span>
          <span className="h-px w-8 bg-line-strong" aria-hidden />
          {eyebrow}
        </p>
      </div>
      <div className="md:col-span-9">
        <h2
          id={id}
          className="text-balance-pretty text-4xl leading-[1.05] font-semibold tracking-[-0.035em] text-fg sm:text-5xl lg:text-6xl"
        >
          {title}
        </h2>
        {intro && <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
      </div>
    </header>
  );
}

/** Serif italic accent word for headlines. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="font-serif font-normal tracking-normal italic text-accent-strong">{children}</span>;
}

export function Card({ className = "", ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`rounded-2xl border border-line bg-surface/70 shadow-card backdrop-blur-sm ${className}`}
      {...props}
    />
  );
}

export function IllustrativeBadge({ label = "Illustrative" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg/70 px-2.5 py-1 font-mono text-[10px] tracking-wide text-muted uppercase backdrop-blur">
      <span className="size-1.5 rounded-full bg-violet" aria-hidden />
      {label}
    </span>
  );
}

export function LinkedInIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
