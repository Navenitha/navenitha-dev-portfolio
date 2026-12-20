/**
 * Recreated, illustrative interface mockups. All names and data are fictional.
 * These are NOT production screenshots.
 */
import {
  Bell,
  BookOpen,
  Bot,
  Camera,
  CheckCircle2,
  FileText,
  Home,
  Megaphone,
  MessageSquare,
  Mic,
  Send,
  Shield,
  Users,
  Volume2,
  AlertTriangle,
  Layers,
} from "lucide-react";
import type { MockupKind } from "@/lib/types";

function Phone({ children, className = "relative" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`aspect-[9/18.5] rounded-[1.6rem] border border-line-strong bg-bg p-1.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)] ${className}`}
    >
      <div className="relative h-full overflow-hidden rounded-[1.25rem] border border-line bg-surface">
        <div className="absolute top-1.5 left-1/2 z-10 h-3 w-12 -translate-x-1/2 rounded-full bg-bg" />
        {children}
      </div>
    </div>
  );
}

function Window({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line-strong bg-surface shadow-[0_30px_60px_-24px_rgb(0_0_0/0.5)] ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line bg-surface-2/70 px-3 py-2">
        <span className="size-2 rounded-full bg-danger/70" />
        <span className="size-2 rounded-full bg-warning/70" />
        <span className="size-2 rounded-full bg-success/70" />
        <span className="ml-2 truncate font-mono text-[9px] text-muted">{title}</span>
      </div>
      {children}
    </div>
  );
}

/* ── O'Care ─────────────────────────────────────────────────────── */

function OCarePhoneHome() {
  return (
    <div className="flex h-full flex-col px-3 pt-6 pb-2 text-[8px]">
      <p className="text-[7px] text-muted">Good morning</p>
      <p className="text-[10px] font-semibold text-fg">Student A.</p>
      <div className="mt-3 grid place-items-center rounded-xl border border-danger/30 bg-danger/10 py-3">
        <div className="grid size-12 place-items-center rounded-full bg-danger text-[9px] font-bold text-white shadow-[0_0_0_6px_rgb(255_107_122/0.15)]">
          SOS
        </div>
        <p className="mt-1.5 text-[7px] text-fg-soft">Hold to send alert</p>
      </div>
      <p className="mt-3 text-[7px] font-medium tracking-wide text-muted uppercase">Announcements</p>
      {["Sports day schedule", "Library hours update"].map((t) => (
        <div key={t} className="mt-1.5 flex items-center gap-1.5 rounded-lg border border-line bg-bg/50 p-1.5">
          <Megaphone className="size-2.5 text-accent" />
          <span className="truncate text-fg-soft">{t}</span>
        </div>
      ))}
      <div className="mt-auto flex justify-around border-t border-line pt-1.5 text-muted">
        <Home className="size-3 text-accent" />
        <BookOpen className="size-3" />
        <MessageSquare className="size-3" />
        <Bell className="size-3" />
      </div>
    </div>
  );
}

function OCarePhoneDiary() {
  return (
    <div className="flex h-full flex-col px-3 pt-6 pb-2 text-[8px]">
      <p className="text-[10px] font-semibold text-fg">Diary</p>
      <div className="mt-2 flex gap-1">
        {["M", "T", "W", "T", "F"].map((d, i) => (
          <span key={i} className={`grid size-5 place-items-center rounded-md text-[7px] ${i === 2 ? "bg-accent text-white" : "bg-surface-2 text-muted"}`}>
            {d}
          </span>
        ))}
      </div>
      {[
        ["Maths", "Worksheet 4, Q1–10"],
        ["Science", "Read chapter 3"],
        ["Note", "Bring PE kit"],
      ].map(([a, b]) => (
        <div key={a} className="mt-2 rounded-lg border border-line bg-bg/50 p-1.5">
          <p className="font-medium text-fg">{a}</p>
          <p className="text-[7px] text-muted">{b}</p>
        </div>
      ))}
      <div className="mt-auto flex justify-around border-t border-line pt-1.5 text-muted">
        <Home className="size-3" />
        <BookOpen className="size-3 text-accent" />
        <MessageSquare className="size-3" />
        <Bell className="size-3" />
      </div>
    </div>
  );
}

function OCarePhoneChat() {
  return (
    <div className="flex h-full flex-col px-3 pt-6 pb-2 text-[8px]">
      <p className="text-[10px] font-semibold text-fg">Messages</p>
      <p className="text-[7px] text-success">● Live</p>
      <div className="mt-2 space-y-1.5">
        <p className="w-4/5 rounded-lg rounded-tl-sm bg-surface-2 p-1.5 text-fg-soft">Hi, is everything okay?</p>
        <p className="ml-auto w-3/5 rounded-lg rounded-tr-sm bg-accent p-1.5 text-white">Yes, all good now.</p>
        <p className="w-3/5 rounded-lg rounded-tl-sm bg-surface-2 p-1.5 text-fg-soft">Thanks for letting us know.</p>
      </div>
      <div className="mt-auto flex items-center gap-1 rounded-full border border-line px-2 py-1 text-muted">
        <span className="flex-1 text-[7px]">Type a message</span>
        <Send className="size-2.5 text-accent" />
      </div>
    </div>
  );
}

function OCareAdmin({ compact = false }: { compact?: boolean }) {
  const rows = [
    ["#C-0142", "Wellbeing check", "Open", "text-warning"],
    ["#C-0139", "SOS follow-up", "In review", "text-accent-strong"],
    ["#C-0131", "Incident report", "Resolved", "text-success"],
    ["#C-0127", "Wellbeing check", "Resolved", "text-success"],
  ];
  return (
    <Window title="admin.ocare.example — Cases">
      <div className="flex text-[9px]">
        {!compact && (
          <div className="hidden w-28 shrink-0 space-y-1 border-r border-line p-2 sm:block">
            {[
              [Layers, "Overview"],
              [Shield, "Cases"],
              [Megaphone, "Announcements"],
              [Users, "Users & roles"],
            ].map(([Icon, l], i) => {
              const I = Icon as typeof Shield;
              return (
                <div key={l as string} className={`flex items-center gap-1.5 rounded-md px-1.5 py-1 ${i === 1 ? "bg-accent-soft text-accent-strong" : "text-muted"}`}>
                  <I className="size-2.5" /> {l as string}
                </div>
              );
            })}
          </div>
        )}
        <div className="flex-1 p-2.5">
          <div className="grid grid-cols-3 gap-1.5">
            {[
              ["Open", "12"],
              ["In review", "5"],
              ["Resolved", "48"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-md border border-line bg-bg/40 p-1.5">
                <p className="text-[7px] text-muted">{k}</p>
                <p className="text-[12px] font-semibold text-fg">{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-2 overflow-hidden rounded-md border border-line">
            {rows.map(([id, t, s, c]) => (
              <div key={id} className="flex items-center justify-between border-b border-line px-2 py-1 last:border-0">
                <span className="font-mono text-[8px] text-faint">{id}</span>
                <span className="flex-1 truncate px-2 text-fg-soft">{t}</span>
                <span className={`text-[8px] ${c}`}>{s}</span>
              </div>
            ))}
          </div>
          {!compact && (
            <div className="mt-2 flex items-center gap-1.5 rounded-md border border-violet/30 bg-violet-soft p-1.5 text-[8px] text-fg-soft">
              <Bot className="size-3 text-violet" /> AI-assisted summary available for #C-0142
            </div>
          )}
        </div>
      </div>
    </Window>
  );
}

export function OCareMockup({ variant }: { variant: "card" | "full" }) {
  if (variant === "card") {
    return (
      <div className="relative h-full w-full">
        <div className="absolute top-[14%] left-[6%] w-[72%]">
          <OCareAdmin compact />
        </div>
        <Phone className="absolute right-[6%] bottom-[-22%] w-[30%]">
          <OCarePhoneHome />
        </Phone>
      </div>
    );
  }
  return (
    <div className="grid gap-6">
      <div className="mx-auto grid w-full max-w-2xl grid-cols-3 gap-3 sm:gap-6">
        <Phone><OCarePhoneHome /></Phone>
        <Phone><OCarePhoneDiary /></Phone>
        <Phone><OCarePhoneChat /></Phone>
      </div>
      <OCareAdmin />
    </div>
  );
}

/* ── Nexus Hub ──────────────────────────────────────────────────── */

export function NexusMockup({ variant }: { variant: "card" | "full" }) {
  const agents = [
    ["Research assistant", "Idle", "bg-faint"],
    ["Document helper", "Running", "bg-success"],
    ["Data summariser", "Queued", "bg-warning"],
  ];
  return (
    <div className={variant === "card" ? "absolute inset-x-[7%] top-[14%]" : ""}>
      <Window title="nexus-hub.example — Workspace">
        <div className="grid grid-cols-5 text-[9px]">
          <div className="col-span-2 space-y-1.5 border-r border-line p-2.5">
            <p className="text-[7px] tracking-wide text-muted uppercase">Agents</p>
            {agents.map(([n, s, c], i) => (
              <div key={n} className={`rounded-md border p-1.5 ${i === 1 ? "border-violet/40 bg-violet-soft" : "border-line bg-bg/40"}`}>
                <div className="flex items-center gap-1.5">
                  <Bot className="size-2.5 text-violet" />
                  <span className="truncate text-fg">{n}</span>
                </div>
                <div className="mt-0.5 flex items-center gap-1 text-[7px] text-muted">
                  <span className={`size-1.5 rounded-full ${c}`} /> {s}
                </div>
              </div>
            ))}
          </div>
          <div className="col-span-3 flex flex-col p-2.5">
            <p className="text-[7px] tracking-wide text-muted uppercase">Run · Document helper</p>
            <div className="mt-1.5 space-y-1.5">
              <p className="ml-auto w-4/5 rounded-md bg-accent p-1.5 text-white">Summarise the onboarding guide.</p>
              <div className="w-11/12 rounded-md border border-line bg-bg/40 p-1.5 text-fg-soft">
                <p className="text-[7px] text-violet">Step 1 · Retrieve document</p>
                <p className="text-[7px] text-violet">Step 2 · Summarise sections</p>
                <p className="mt-1">Here is a short summary of the guide…</p>
              </div>
            </div>
            {variant === "full" && (
              <div className="mt-2 grid grid-cols-3 gap-1 font-mono text-[7px] text-muted">
                <span className="rounded border border-line p-1">React UI</span>
                <span className="rounded border border-line p-1">Spring API</span>
                <span className="rounded border border-violet/30 p-1">Python svc</span>
              </div>
            )}
          </div>
        </div>
      </Window>
    </div>
  );
}

/* ── Lisa ───────────────────────────────────────────────────────── */

export function LisaMockup({ variant }: { variant: "card" | "full" }) {
  return (
    <div className={variant === "card" ? "absolute inset-x-[7%] top-[14%]" : ""}>
      <Window title="Lisa — On-Prem Presenter">
        <div className="grid grid-cols-5 text-[9px]">
          <div className="col-span-3 border-r border-line p-2.5">
            <div className="flex items-center gap-1.5 text-muted">
              <FileText className="size-2.5 text-accent" />
              <span className="truncate font-mono text-[8px]">product-overview.pdf · p.3</span>
            </div>
            <div className="mt-2 aspect-[4/3] rounded-md border border-line bg-bg/50 p-2">
              <div className="h-2 w-2/3 rounded bg-fg/70" />
              <div className="mt-2 space-y-1">
                <div className="h-1 w-full rounded bg-line-strong" />
                <div className="h-1 w-11/12 rounded bg-line-strong" />
                <div className="h-1 w-4/5 rounded bg-accent/40" />
                <div className="h-1 w-full rounded bg-line-strong" />
              </div>
              <div className="mt-2 grid grid-cols-3 gap-1">
                <div className="h-6 rounded bg-accent-soft" />
                <div className="h-6 rounded bg-violet-soft" />
                <div className="h-6 rounded bg-surface-2" />
              </div>
            </div>
          </div>
          <div className="col-span-2 flex flex-col p-2.5">
            <p className="text-[7px] tracking-wide text-muted uppercase">Chat</p>
            <p className="mt-1.5 ml-auto rounded-md bg-accent p-1.5 text-white">What does this page cover?</p>
            <div className="mt-1.5 rounded-md border border-line bg-bg/40 p-1.5 text-fg-soft">It introduces three main features…</div>
            <div className="mt-auto flex items-center gap-1.5 rounded-md border border-violet/30 bg-violet-soft p-1.5 text-violet">
              <Volume2 className="size-2.5" />
              <span className="flex flex-1 items-end gap-[2px]" aria-hidden>
                {[3, 6, 4, 8, 5, 7, 3, 6, 4].map((h, i) => (
                  <span key={i} className="w-[2px] rounded bg-violet" style={{ height: h }} />
                ))}
              </span>
              <Mic className="size-2.5" />
            </div>
          </div>
        </div>
      </Window>
    </div>
  );
}

/* ── Computer vision ────────────────────────────────────────────── */

export function VisionMockup({ variant }: { variant: "card" | "full" }) {
  const steps = [
    ["Capture", "ok"],
    ["Process", "ok"],
    ["Validate", "ok"],
    ["Annotate", "run"],
  ];
  return (
    <div className={variant === "card" ? "absolute inset-x-[7%] top-[14%]" : ""}>
      <Window title="vision-monitor.example — Live">
        <div className="grid grid-cols-5 gap-2 p-2.5 text-[9px]">
          <div className="relative col-span-3 aspect-[4/3] overflow-hidden rounded-md border border-line bg-[linear-gradient(135deg,var(--surface-2),var(--bg))]">
            <div className="bg-grid absolute inset-0 opacity-70" />
            <div className="absolute top-[22%] left-[14%] h-[38%] w-[30%] rounded-sm border border-success">
              <span className="absolute -top-3 left-0 bg-success px-1 font-mono text-[6px] text-bg">object · valid</span>
            </div>
            <div className="absolute top-[48%] left-[56%] h-[30%] w-[26%] rounded-sm border border-warning">
              <span className="absolute -top-3 left-0 bg-warning px-1 font-mono text-[6px] text-bg">region · review</span>
            </div>
            <div className="absolute top-1.5 left-1.5 flex items-center gap-1 rounded bg-bg/70 px-1 font-mono text-[6px] text-danger">
              <span className="size-1 rounded-full bg-danger" /> LIVE
            </div>
            <Camera className="absolute right-1.5 bottom-1.5 size-2.5 text-muted" />
          </div>
          <div className="col-span-2 space-y-1">
            <p className="text-[7px] tracking-wide text-muted uppercase">Pipeline</p>
            {steps.map(([s, st]) => (
              <div key={s} className="flex items-center justify-between rounded-md border border-line bg-bg/40 px-1.5 py-1">
                <span className="text-fg-soft">{s}</span>
                {st === "ok" ? (
                  <CheckCircle2 className="size-2.5 text-success" />
                ) : (
                  <span className="size-2 animate-pulse rounded-full bg-accent" />
                )}
              </div>
            ))}
            <div className="flex items-center gap-1 rounded-md border border-warning/30 bg-warning/10 px-1.5 py-1 text-[7px] text-warning">
              <AlertTriangle className="size-2.5" /> 1 item flagged
            </div>
          </div>
        </div>
        {variant === "full" && (
          <div className="grid grid-cols-6 gap-1 border-t border-line p-2.5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={`aspect-square rounded border ${i === 4 ? "border-warning" : "border-line"} bg-surface-2`} />
            ))}
          </div>
        )}
      </Window>
    </div>
  );
}

export function GenericMockup() {
  return (
    <div className="absolute inset-x-[10%] top-[18%]">
      <Window title="project">
        <div className="space-y-1.5 p-3">
          <div className="h-2 w-1/2 rounded bg-fg/60" />
          <div className="h-1.5 w-full rounded bg-line-strong" />
          <div className="h-1.5 w-4/5 rounded bg-line-strong" />
        </div>
      </Window>
    </div>
  );
}

export function ProjectMockup({ kind, variant }: { kind: MockupKind; variant: "card" | "full" }) {
  switch (kind) {
    case "ocare":
      return <OCareMockup variant={variant} />;
    case "nexus":
      return <NexusMockup variant={variant} />;
    case "lisa":
      return <LisaMockup variant={variant} />;
    case "vision":
      return <VisionMockup variant={variant} />;
    default:
      return <GenericMockup />;
  }
}
