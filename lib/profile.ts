import type { Credential, Role, SkillCategory } from "./types";

/**
 * SKILLS — depth reflects hands-on use, not a rating.
 * VERIFY each `depth` value; move things between tiers so they match your experience.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    label: "Backend",
    summary: "Java and Spring Boot services, REST APIs and the persistence layer behind them.",
    skills: [
      { name: "Java", depth: "applied", projects: ["ocare", "nexus-hub"] },
      { name: "Spring Boot", depth: "applied", projects: ["ocare", "nexus-hub"] },
      { name: "REST APIs", depth: "applied", projects: ["ocare", "nexus-hub"] },
      { name: "Spring Data JPA", depth: "applied", projects: ["ocare"] },
      { name: "Hibernate", depth: "applied", projects: ["ocare"] },
      { name: "Python", depth: "applied", projects: ["nexus-hub", "lisa", "dyson-cyclone"] },
      { name: "FastAPI", depth: "familiar", projects: ["lisa"] },
      { name: "Node.js", depth: "familiar" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    summary: "Component-driven web interfaces with React and Next.js.",
    skills: [
      { name: "React", depth: "applied", projects: ["nexus-hub"] },
      { name: "Next.js", depth: "applied", projects: ["ocare"] },
      { name: "TypeScript", depth: "applied" },
      { name: "JavaScript", depth: "applied" },
      { name: "Angular", depth: "familiar" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    summary: "Cross-platform apps with React Native and Expo, through to store release.",
    skills: [
      { name: "React Native", depth: "applied", projects: ["ocare"] },
      { name: "Expo", depth: "applied", projects: ["ocare"] },
      {
        name: "Expo Application Services",
        depth: "applied",
        projects: ["ocare"],
        note: "Google Play & App Store submission",
      },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    summary: "Relational modelling and data access, primarily PostgreSQL.",
    skills: [
      { name: "PostgreSQL", depth: "applied", projects: ["ocare"] },
      { name: "MySQL", depth: "familiar" },
      { name: "MongoDB", depth: "familiar" },
    ],
  },
  {
    id: "realtime",
    label: "Messaging & Real-Time",
    summary: "Asynchronous messaging and live updates within application stacks.",
    skills: [
      { name: "RabbitMQ", depth: "familiar", projects: ["ocare"], note: "Part of the O'Care stack" },
      { name: "WebSocket", depth: "familiar", projects: ["ocare"] },
      { name: "STOMP", depth: "familiar", projects: ["ocare"] },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & Tools",
    summary: "Day-to-day engineering tooling and cloud foundations.",
    skills: [
      { name: "Git", depth: "applied" },
      { name: "Maven", depth: "applied", projects: ["ocare"] },
      { name: "Flyway", depth: "familiar", projects: ["ocare"] },
      { name: "Docker", depth: "familiar" },
      { name: "AWS fundamentals", depth: "learning", note: "PayNet AWS re/Start training" },
    ],
  },
  {
    id: "ai",
    label: "AI & Data",
    summary: "Integrating AI capabilities into applications, plus computer-vision work.",
    skills: [
      {
        name: "AI application integration",
        depth: "applied",
        projects: ["nexus-hub", "lisa"],
      },
      { name: "AI agents", depth: "familiar", projects: ["nexus-hub"] },
      { name: "Computer Vision", depth: "familiar", projects: ["dyson-cyclone"] },
      { name: "OpenCV", depth: "familiar", projects: ["dyson-cyclone"] },
      { name: "Machine Learning fundamentals", depth: "learning", note: "Coursework and training" },
    ],
  },
];

export const depthMeta = {
  applied: { label: "Applied", description: "Used hands-on in professional project work" },
  familiar: { label: "Familiar", description: "Narrower scope, academic use, or working within a stack" },
  learning: { label: "Learning", description: "Training, coursework or independent study" },
} as const;

/**
 * EXPERIENCE — dates are from the brief. VERIFY the summaries and
 * bullet points against your resume (only use what your resume supports).
 */
export const roles: Role[] = [
  {
    company: "OC Global Technology",
    title: "Full Stack Developer",
    start: "Jan 2026",
    end: "Present",
    current: true,
    summary:
      "Full-stack and mobile development across a React Native app, Spring Boot backend and PostgreSQL data layer.",
    points: [
      "Contributing to mobile application development with React Native and Expo",
      "Backend development with Java, Spring Boot and Spring Data JPA",
      "Requirements analysis, technical specifications and workflow planning",
      "Debugging, deployment activities and app-store releases via Expo EAS",
    ],
    tech: ["Java", "Spring Boot", "React Native", "Expo", "Next.js", "PostgreSQL"],
  },
  {
    company: "Imagine AI",
    title: "Software Engineer",
    start: "Sep 2025",
    end: "Jan 2026",
    summary: "Software engineering on AI-oriented applications across backend, frontend and Python services.",
    points: [
      "Application development with Java/Spring Boot, Python and React",
      "Contributing to AI application integration work",
    ],
    tech: ["Java", "Spring Boot", "Python", "React"],
  },
  {
    company: "Imagine AI",
    title: "Software Engineering Intern",
    start: "Jul 2025",
    end: "Sep 2025",
    summary: "Internship contributing to software development within an AI-focused engineering team.",
    points: ["Contributing to development tasks across the team's application stack"],
    tech: ["Python"],
  },
];

/**
 * EDUCATION & LEARNING — leave `date` undefined if you don't want it shown.
 * VERIFY credential names, types and dates against your resume.
 */
export const education: Credential = {
  name: "Bachelor of Computer Science (Software Engineering) (Hons.)",
  issuer: "Universiti Tenaga Nasional (UNITEN)",
  type: "degree",
  // PLACEHOLDER — e.g. "2025". Shown only when set.
  date: undefined,
};

export const credentials: Credential[] = [
  {
    name: "AWS re/Start",
    issuer: "PayNet",
    type: "training",
    note: "Cloud fundamentals training programme — not an AWS certification",
  },
  { name: "Data Engineering with SQL", issuer: "Databricks", type: "course" },
  { name: "Generative AI Fundamentals", issuer: "Databricks", type: "course" },
  { name: "AI Agent Fundamentals", issuer: "Databricks", type: "course" },
  { name: "Machine Learning Fundamentals", issuer: "Alteryx", type: "course" },
];

export const credentialTypeLabel: Record<Credential["type"], string> = {
  degree: "Degree",
  certification: "Certification",
  course: "Completed course",
  training: "Training programme",
};
