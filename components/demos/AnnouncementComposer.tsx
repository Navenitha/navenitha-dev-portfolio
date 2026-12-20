"use client";

import { useState, type SubmitEvent } from "react";

type Audience = "ALL" | "STAFF" | "STUDENTS";
const MAX = 60;

/**
 * Live version of the component shown in the code listing.
 * Same state and event logic — only styling classes are added here.
 */
export function AnnouncementComposer() {
  const [title, setTitle] = useState("Library opens late on Friday");
  const [audience, setAudience] = useState<Audience>("ALL");
  const [posted, setPosted] = useState<string[]>([]);

  const remaining = MAX - title.length;
  const isValid = title.trim().length > 0 && remaining >= 0;

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isValid) return;
    setPosted((prev) => [`[${audience}] ${title.trim()}`, ...prev].slice(0, 3));
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="composer-title" className="text-xs font-medium text-fg-soft">
          Announcement title
        </label>
        <input
          id="composer-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-line bg-bg/70 px-3 py-2.5 text-sm text-fg outline-none focus:border-accent/60"
          placeholder="Type something…"
        />
      </div>
      <div className="flex items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-xs text-fg-soft">
          Audience
          <select
            value={audience}
            onChange={(e) => setAudience(e.target.value as Audience)}
            className="rounded-md border border-line bg-bg px-2 py-1.5 text-xs text-fg"
          >
            <option value="ALL">Everyone</option>
            <option value="STAFF">Staff</option>
            <option value="STUDENTS">Students</option>
          </select>
        </label>
        <p className={`font-mono text-xs ${remaining < 0 ? "text-danger" : remaining < 10 ? "text-warning" : "text-muted"}`} aria-live="polite">
          {remaining} characters left
        </p>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-surface-2" aria-hidden>
        <div
          className={`h-full rounded-full transition-all duration-300 ${remaining < 0 ? "bg-danger" : "bg-accent"}`}
          style={{ width: `${Math.min(100, (title.length / MAX) * 100)}%` }}
        />
      </div>
      <button
        type="submit"
        disabled={!isValid}
        className="inline-flex min-h-10 w-full items-center justify-center rounded-full bg-fg text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        Post
      </button>
      <ul className="space-y-1.5" aria-label="Posted announcements">
        {posted.length === 0 && <li className="text-xs text-faint">Posted items appear here.</li>}
        {posted.map((p, i) => (
          <li key={i} className="rounded-lg border border-line bg-bg/50 px-3 py-2 font-mono text-[12px] text-fg-soft">
            {p}
          </li>
        ))}
      </ul>
    </form>
  );
}
