"use client";

import { AnimatePresence, motion } from "motion/react";
import { Ban, CircleCheck, KeyRound, ShieldCheck, UserRound, Fingerprint } from "lucide-react";
import { useState } from "react";
import { IllustrativeBadge } from "@/components/ui/primitives";

/** Generic, illustrative roles and permissions — not taken from any real system. */
const roles = [
  { id: "GUEST", label: "Guest", desc: "Not signed in" },
  { id: "MEMBER", label: "Member", desc: "Signed-in user" },
  { id: "EDITOR", label: "Editor", desc: "Creates and edits content" },
  { id: "ADMIN", label: "Admin", desc: "Manages the workspace" },
] as const;

type RoleId = (typeof roles)[number]["id"];

const actions = [
  { id: "read", label: "Read posts", perm: "post:read" },
  { id: "comment", label: "Comment on a post", perm: "comment:create" },
  { id: "create", label: "Create a post", perm: "post:create" },
  { id: "publish", label: "Publish to everyone", perm: "post:publish" },
  { id: "users", label: "Manage users", perm: "user:manage" },
  { id: "audit", label: "View audit log", perm: "audit:read" },
] as const;

type ActionId = (typeof actions)[number]["id"];

const grants: Record<RoleId, ActionId[]> = {
  GUEST: [],
  MEMBER: ["read", "comment"],
  EDITOR: ["read", "comment", "create", "publish"],
  ADMIN: ["read", "comment", "create", "publish", "users", "audit"],
};

export function RbacExplorer() {
  const [role, setRole] = useState<RoleId>("EDITOR");
  const [action, setAction] = useState<ActionId>("publish");
  const authenticated = role !== "GUEST";
  const allowed = authenticated && grants[role].includes(action);
  const act = actions.find((a) => a.id === action)!;

  const steps = [
    {
      icon: Fingerprint,
      title: "Authentication",
      ok: authenticated,
      detail: authenticated ? "Token present and valid (simulated)" : "No token — request rejected",
      code: authenticated ? "200 → continue" : "401 Unauthorized",
    },
    {
      icon: UserRound,
      title: "Role identification",
      ok: authenticated,
      skipped: !authenticated,
      detail: authenticated ? `Role resolved from token claims: ${role}` : "Skipped",
      code: authenticated ? `roles: ["${role}"]` : "—",
    },
    {
      icon: KeyRound,
      title: "Permission check",
      ok: allowed,
      skipped: !authenticated,
      detail: authenticated ? `Does ${role} hold "${act.perm}"?` : "Skipped",
      code: authenticated ? (allowed ? "granted" : "403 Forbidden") : "—",
    },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-5 rounded-2xl border border-line bg-surface/70 p-5 shadow-card sm:p-6 lg:col-span-5">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">1 · Choose a role</p>
          <IllustrativeBadge label="Example roles" />
        </div>
        <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Role">
          {roles.map((r) => (
            <button
              key={r.id}
              type="button"
              role="radio"
              aria-checked={role === r.id}
              onClick={() => setRole(r.id)}
              className={`min-h-14 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                role === r.id ? "border-accent/60 bg-accent-soft" : "border-line hover:border-line-strong"
              }`}
            >
              <span className="block text-sm font-medium text-fg">{r.label}</span>
              <span className="block text-[11px] text-muted">{r.desc}</span>
            </button>
          ))}
        </div>

        <p className="pt-2 font-mono text-[10px] tracking-[0.16em] text-faint uppercase">2 · Attempt an action</p>
        <ul className="space-y-1.5" role="radiogroup" aria-label="Action">
          {actions.map((a) => {
            const can = authenticated && grants[role].includes(a.id);
            return (
              <li key={a.id}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={action === a.id}
                  onClick={() => setAction(a.id)}
                  className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border px-3 text-left text-sm transition-colors ${
                    action === a.id ? "border-line-strong bg-surface-2 text-fg" : "border-line text-fg-soft hover:border-line-strong"
                  }`}
                >
                  <span>{a.label}</span>
                  <span className="flex items-center gap-2">
                    <code className="hidden font-mono text-[10px] text-faint sm:inline">{a.perm}</code>
                    {can ? (
                      <CircleCheck className="size-4 text-success" aria-label="allowed" />
                    ) : (
                      <Ban className="size-4 text-faint" aria-label="not allowed" />
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-col gap-4 lg:col-span-7">
        <div className="rounded-2xl border border-line bg-surface/70 p-5 shadow-card sm:p-6">
          <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">3 · What the server checks</p>
          <ol className="mt-5 grid gap-3 sm:grid-cols-3">
            {steps.map((s, i) => (
              <motion.li
                key={`${s.title}-${role}-${action}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: s.skipped ? 0.4 : 1, y: 0 }}
                transition={{ delay: i * 0.12 }}
                className={`rounded-xl border p-4 ${
                  s.skipped ? "border-line" : s.ok ? "border-success/30 bg-success/5" : "border-danger/30 bg-danger/5"
                }`}
              >
                <div className="flex items-center justify-between">
                  <s.icon className={`size-4 ${s.skipped ? "text-faint" : s.ok ? "text-success" : "text-danger"}`} aria-hidden />
                  <span className="font-mono text-[10px] text-faint">0{i + 1}</span>
                </div>
                <p className="mt-3 text-sm font-medium text-fg">{s.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{s.detail}</p>
                <code className="mt-3 block font-mono text-[11px] text-fg-soft">{s.code}</code>
              </motion.li>
            ))}
          </ol>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${role}-${action}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            aria-live="polite"
            className={`flex items-center gap-4 rounded-2xl border p-5 sm:p-6 ${
              allowed ? "border-success/40 bg-success/10" : "border-danger/40 bg-danger/10"
            }`}
          >
            <span
              className={`grid size-12 shrink-0 place-items-center rounded-full ${allowed ? "bg-success/20 text-success" : "bg-danger/20 text-danger"}`}
            >
              {allowed ? <ShieldCheck className="size-6" /> : <Ban className="size-6" />}
            </span>
            <div>
              <p className={`text-lg font-semibold ${allowed ? "text-success" : "text-danger"}`}>
                {allowed ? "Access granted" : !authenticated ? "401 · Authentication required" : "403 · Access denied"}
              </p>
              <p className="text-sm text-fg-soft">
                {roles.find((r) => r.id === role)!.label} → {act.label.toLowerCase()}
                {!allowed && authenticated && ` — needs "${act.perm}"`}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        <p className="text-xs leading-relaxed text-faint">
          In a Spring Boot service this check typically lives in the security layer (e.g. method-level{" "}
          <code className="font-mono text-muted">@PreAuthorize</code>) so it&apos;s enforced on the server — the UI only
          reflects it. Roles and permissions here are generic examples.
        </p>
      </div>
    </div>
  );
}
