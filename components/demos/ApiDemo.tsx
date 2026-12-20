"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, Loader2, Play, RotateCcw, X } from "lucide-react";
import { useRef, useState } from "react";
import { IllustrativeBadge } from "@/components/ui/primitives";
import { CodeBlock } from "./CodeBlock";

type Method = "GET" | "POST" | "DELETE";

interface Endpoint {
  id: string;
  method: Method;
  path: string;
  description: string;
  needsBody: boolean;
  defaultBody?: string;
  minRole: "MEMBER" | "EDITOR" | "ADMIN";
}

const endpoints: Endpoint[] = [
  {
    id: "list",
    method: "GET",
    path: "/api/v1/announcements?page=0&size=2",
    description: "List published announcements, paginated.",
    needsBody: false,
    minRole: "MEMBER",
  },
  {
    id: "create",
    method: "POST",
    path: "/api/v1/announcements",
    description: "Create an announcement. Validates the body and requires the EDITOR role.",
    needsBody: true,
    defaultBody: `{\n  "title": "Library opens late on Friday",\n  "body": "Doors open at 10:00 this week.",\n  "audience": "ALL"\n}`,
    minRole: "EDITOR",
  },
  {
    id: "get-missing",
    method: "GET",
    path: "/api/v1/announcements/9999",
    description: "Fetch a single announcement by id — this one doesn't exist.",
    needsBody: false,
    minRole: "MEMBER",
  },
  {
    id: "delete",
    method: "DELETE",
    path: "/api/v1/announcements/42",
    description: "Delete an announcement. Requires the ADMIN role.",
    needsBody: false,
    minRole: "ADMIN",
  },
];

const roleRank = { MEMBER: 1, EDITOR: 2, ADMIN: 3 } as const;
type Role = keyof typeof roleRank;

const stages = [
  { id: "client", label: "Client", detail: "Sends HTTP request with JSON + bearer token" },
  { id: "security", label: "Security filter", detail: "Validates the token and loads the caller's role" },
  { id: "controller", label: "Controller", detail: "Maps route, deserialises & validates the body" },
  { id: "service", label: "Service", detail: "Applies business rules and permission checks" },
  { id: "repository", label: "Repository", detail: "Reads or writes via Spring Data JPA" },
  { id: "response", label: "Response", detail: "Serialises the result with a status code" },
] as const;

type StageId = (typeof stages)[number]["id"];

interface Result {
  status: number;
  statusText: string;
  body: unknown;
  stoppedAt: StageId;
}

const ts = "2026-01-15T09:30:00Z";

function simulate(ep: Endpoint, bodyText: string, authed: boolean, role: Role): Result {
  const error = (status: number, statusText: string, message: string, stoppedAt: StageId, extra?: object) => ({
    status,
    statusText,
    stoppedAt,
    body: { timestamp: ts, status, error: statusText, message, path: ep.path.split("?")[0], ...extra },
  });

  if (!authed) return error(401, "Unauthorized", "Missing or invalid bearer token", "security");

  let parsed: Record<string, unknown> | null = null;
  if (ep.needsBody) {
    try {
      parsed = JSON.parse(bodyText);
    } catch {
      return error(400, "Bad Request", "Malformed JSON request body", "controller");
    }
    const errors: { field: string; message: string }[] = [];
    const title = parsed?.title;
    if (typeof title !== "string" || title.trim() === "") errors.push({ field: "title", message: "must not be blank" });
    else if (title.length > 120) errors.push({ field: "title", message: "size must be between 1 and 120" });
    if (!["ALL", "STAFF", "STUDENTS"].includes(String(parsed?.audience)))
      errors.push({ field: "audience", message: "must be one of ALL, STAFF, STUDENTS" });
    if (errors.length) return error(400, "Bad Request", "Validation failed", "controller", { errors });
  }

  if (roleRank[role] < roleRank[ep.minRole])
    return error(403, "Forbidden", `Requires role ${ep.minRole} or higher`, "service");

  switch (ep.id) {
    case "list":
      return {
        status: 200,
        statusText: "OK",
        stoppedAt: "response",
        body: {
          content: [
            { id: 42, title: "Sports day schedule", audience: "ALL", publishedAt: "2026-01-14T08:00:00Z" },
            { id: 41, title: "Library hours update", audience: "STUDENTS", publishedAt: "2026-01-12T08:00:00Z" },
          ],
          page: 0,
          size: 2,
          totalElements: 17,
        },
      };
    case "create":
      return {
        status: 201,
        statusText: "Created",
        stoppedAt: "response",
        body: { id: 43, ...parsed, status: "PUBLISHED", createdBy: "demo-user", createdAt: ts },
      };
    case "get-missing":
      return error(404, "Not Found", "Announcement 9999 not found", "repository");
    case "delete":
      return { status: 204, statusText: "No Content", stoppedAt: "response", body: null };
    default:
      return error(500, "Internal Server Error", "Unexpected", "service");
  }
}

const methodColor: Record<Method, string> = {
  GET: "text-success border-success/30 bg-success/10",
  POST: "text-accent-strong border-accent/30 bg-accent-soft",
  DELETE: "text-danger border-danger/30 bg-danger/10",
};

export function ApiDemo() {
  const [epId, setEpId] = useState(endpoints[1].id);
  const ep = endpoints.find((e) => e.id === epId)!;
  const [body, setBody] = useState(ep.defaultBody ?? "");
  const [authed, setAuthed] = useState(true);
  const [role, setRole] = useState<Role>("EDITOR");
  const [running, setRunning] = useState(false);
  const [stageIdx, setStageIdx] = useState(-1);
  const [result, setResult] = useState<Result | null>(null);
  const timers = useRef<number[]>([]);

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setRunning(false);
    setStageIdx(-1);
    setResult(null);
  };

  const choose = (id: string) => {
    reset();
    setEpId(id);
    setBody(endpoints.find((e) => e.id === id)?.defaultBody ?? "");
  };

  const send = () => {
    reset();
    const r = simulate(ep, body, authed, role);
    const last = stages.findIndex((s) => s.id === r.stoppedAt);
    setRunning(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = reduce ? 0 : 280;
    for (let i = 0; i <= last; i++) {
      timers.current.push(window.setTimeout(() => setStageIdx(i), i * step));
    }
    timers.current.push(
      window.setTimeout(() => {
        setResult(r);
        setRunning(false);
      }, (last + 1) * step),
    );
  };

  const ok = result && result.status < 400;
  const failIdx = result && !ok ? stages.findIndex((s) => s.id === result.stoppedAt) : -1;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Request */}
      <div className="rounded-2xl border border-line bg-surface/70 p-5 shadow-card sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">Request</p>
          <IllustrativeBadge label="Simulated locally" />
        </div>

        <fieldset className="mt-4">
          <legend className="sr-only">Endpoint</legend>
          <div className="space-y-1.5">
            {endpoints.map((e) => (
              <label
                key={e.id}
                className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 transition-colors ${
                  e.id === epId ? "border-accent/50 bg-accent-soft/50" : "border-line hover:border-line-strong"
                }`}
              >
                <input type="radio" name="endpoint" value={e.id} checked={e.id === epId} onChange={() => choose(e.id)} className="sr-only" />
                <span className={`w-14 shrink-0 rounded-md border py-0.5 text-center font-mono text-[10px] font-semibold ${methodColor[e.method]}`}>
                  {e.method}
                </span>
                <span className="truncate font-mono text-[12px] text-fg">{e.path}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className="mt-3 text-sm text-muted">{ep.description}</p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <label className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-line px-3 text-sm text-fg-soft">
            Authorization header
            <button
              type="button"
              role="switch"
              aria-checked={authed}
              onClick={() => {
                setAuthed((a) => !a);
                setResult(null);
                setStageIdx(-1);
              }}
              className={`relative h-6 w-10 rounded-full transition-colors ${authed ? "bg-accent" : "bg-surface-2 ring-1 ring-line-strong"}`}
            >
              <span className={`absolute top-1 left-1 size-4 rounded-full bg-white transition-transform ${authed ? "translate-x-4" : ""}`} />
            </button>
          </label>
          <label className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-line px-3 text-sm text-fg-soft">
            Caller role
            <select
              value={role}
              onChange={(e) => {
                setRole(e.target.value as Role);
                setResult(null);
                setStageIdx(-1);
              }}
              disabled={!authed}
              className="rounded-md border border-line bg-bg px-2 py-1 font-mono text-xs text-fg disabled:opacity-40"
            >
              {Object.keys(roleRank).map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
        </div>

        {ep.needsBody && (
          <div className="mt-4">
            <label htmlFor="api-body" className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
              Request body (editable JSON)
            </label>
            <textarea
              id="api-body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              spellCheck={false}
              rows={6}
              className="mt-2 w-full resize-y rounded-xl border border-line bg-bg/70 p-3 font-mono text-[12.5px] leading-relaxed text-fg outline-none focus:border-accent/60"
            />
            <p className="mt-1.5 text-xs text-faint">Try clearing the title, or setting audience to something else.</p>
          </div>
        )}

        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={send}
            disabled={running}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-fg text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-white disabled:opacity-60"
          >
            {running ? <Loader2 className="size-4 animate-spin" /> : <Play className="size-4" />}
            Send request
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="Reset"
            className="grid size-11 place-items-center rounded-full border border-line text-muted hover:text-fg"
          >
            <RotateCcw className="size-4" />
          </button>
        </div>
      </div>

      {/* Lifecycle + response */}
      <div className="flex flex-col gap-4">
        <div className="rounded-2xl border border-line bg-surface/70 p-5 shadow-card sm:p-6">
          <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">Request lifecycle</p>
          <ol className="mt-4 space-y-0">
            {stages.map((s, i) => {
              const reached = i <= stageIdx;
              const failed = i === failIdx && result !== null;
              const skipped = result !== null && failIdx >= 0 && i > failIdx;
              return (
                <li key={s.id} className="relative flex gap-3 pb-3.5 last:pb-0">
                  {i < stages.length - 1 && (
                    <span
                      className={`absolute top-6 left-[11px] h-[calc(100%-18px)] w-px transition-colors duration-300 ${
                        i < stageIdx && !(failIdx >= 0 && i >= failIdx) ? "bg-accent" : "bg-line"
                      }`}
                      aria-hidden
                    />
                  )}
                  <span
                    className={`relative grid size-6 shrink-0 place-items-center rounded-full border text-[10px] transition-all duration-300 ${
                      failed
                        ? "border-danger bg-danger/15 text-danger"
                        : reached
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-line text-faint"
                    }`}
                  >
                    {failed ? <X className="size-3" /> : reached ? <Check className="size-3" /> : i + 1}
                  </span>
                  <div className={`transition-opacity ${skipped ? "opacity-35" : ""}`}>
                    <p className="text-sm font-medium text-fg">{s.label}</p>
                    <p className="text-xs text-muted">{s.detail}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="rounded-2xl border border-line bg-surface/70 p-5 shadow-card sm:p-6" aria-live="polite">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">Response</p>
            <AnimatePresence>
              {result && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`rounded-md border px-2 py-0.5 font-mono text-xs font-semibold ${
                    ok ? "border-success/30 bg-success/10 text-success" : "border-danger/30 bg-danger/10 text-danger"
                  }`}
                >
                  {result.status} {result.statusText}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <div className="mt-3 min-h-[120px]">
            {result ? (
              result.body === null ? (
                <p className="rounded-xl border border-line bg-bg/60 p-4 font-mono text-xs text-muted">(empty body)</p>
              ) : (
                <CodeBlock code={JSON.stringify(result.body, null, 2)} language="json" compact />
              )
            ) : (
              <p className="grid min-h-[120px] place-items-center rounded-xl border border-dashed border-line text-sm text-faint">
                {running ? "Processing…" : "Send a request to see the response"}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
