import { site } from "@/lib/site";
import { LinkedInIcon } from "@/components/ui/primitives";
import { Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium text-fg">{site.name}</p>
          <p className="mt-1 text-xs">
            {site.title} · {site.tagline}
            {site.location ? ` · ${site.location}` : ""}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={`mailto:${site.email}`}
            className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-accent/60 hover:text-fg"
            aria-label="Email"
          >
            <Mail className="size-4" />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-accent/60 hover:text-fg"
            aria-label="LinkedIn profile (opens in a new tab)"
          >
            <LinkedInIcon />
          </a>
        </div>
      </div>
      <div className="container-page pb-10 text-xs leading-relaxed text-faint">
        <p>
          Project visuals, diagrams and demos on this site are recreated illustrations using fictional data. They do not
          contain proprietary code, internal systems or real user information.
        </p>
        <p className="mt-2">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
