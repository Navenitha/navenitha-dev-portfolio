export type ProjectCategory = "full-stack" | "backend" | "mobile" | "ai-ml";

/**
 * How directly a technology has been used. Deliberately not a percentage.
 * - applied:  used hands-on in professional project work
 * - familiar: used with narrower scope, worked within codebases using it, or academic projects
 * - learning: training programmes, coursework or independent study
 */
export type SkillDepth = "applied" | "familiar" | "learning";

export interface Skill {
  name: string;
  depth: SkillDepth;
  /** slugs of projects where it was applied */
  projects?: string[];
  note?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  summary: string;
  skills: Skill[];
}

export type MockupKind = "ocare" | "nexus" | "lisa" | "vision" | "generic";

export interface CaseStudySection {
  id: string;
  /** Optional tab this section belongs to; projects with tabs render a tabbed case study */
  tab?: string;
  title: string;
  body: string[];
  bullets?: string[];
}

export interface ArchitectureLayer {
  label: string;
  nodes: { name: string; detail: string }[];
}

export interface Project {
  slug: string;
  name: string;
  subtitle: string;
  summary: string;
  categories: ProjectCategory[];
  primaryCategory: string;
  tech: string[];
  featured: boolean;
  /** Set to false to hide a project (e.g. until verified against the resume). */
  visible: boolean;
  mockup: MockupKind;
  /** Short honest statement of the person's role */
  role: string;
  /** Context note shown on the case study (team, employer etc.) */
  context: string;
  highlights: string[];
  architecture?: ArchitectureLayer[];
  /** Ordered tab labels, used when sections carry a `tab` */
  tabs?: string[];
  sections: CaseStudySection[];
}

export interface Role {
  company: string;
  title: string;
  start: string;
  end: string;
  current?: boolean;
  summary: string;
  points: string[];
  tech: string[];
}

export type CredentialType = "degree" | "certification" | "course" | "training";

export interface Credential {
  name: string;
  issuer: string;
  type: CredentialType;
  /** Leave undefined if unknown — it will simply not be shown. */
  date?: string;
  note?: string;
}
