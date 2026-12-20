import type { Credential, Role, SkillCategory } from "./types";

/**
 * SKILLS — depth reflects hands-on use, not a rating.
 * applied  = hands-on professional project experience
 * familiar = narrower scope, academic use, or working within a stack
 * learning = training, coursework or independent study
 * VERIFY: adjust any tier that doesn't match your experience.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    label: "Backend",
    summary: "Java and Spring Boot services, REST APIs, security and the persistence layer behind them.",
    skills: [
      { name: "Java", depth: "applied", projects: ["ocare", "nexus-hub"] },
      { name: "Spring Boot", depth: "applied", projects: ["ocare", "nexus-hub"] },
      { name: "Spring MVC", depth: "applied", projects: ["ocare"] },
      { name: "Spring Data JPA", depth: "applied", projects: ["ocare"] },
      { name: "Hibernate", depth: "applied", projects: ["ocare"] },
      { name: "Spring Security", depth: "applied", projects: ["ocare"], note: "JWT · RBAC" },
      { name: "REST APIs", depth: "applied", projects: ["ocare", "nexus-hub"] },
      { name: "Maven", depth: "applied", projects: ["ocare"] },
      { name: "Python", depth: "applied", projects: ["nexus-hub", "lisa", "dyson-cyclone"] },
      { name: "FastAPI", depth: "familiar", projects: ["lisa"] },
      { name: "Node.js", depth: "familiar" },
      { name: "Express.js", depth: "familiar" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    summary: "Component-driven web interfaces and admin portals.",
    skills: [
      { name: "React", depth: "applied", projects: ["nexus-hub", "lisa"] },
      { name: "Next.js", depth: "applied", projects: ["ocare"], note: "Admin portal" },
      { name: "TypeScript", depth: "applied", projects: ["ocare"] },
      { name: "JavaScript", depth: "applied" },
      { name: "Angular", depth: "familiar" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    summary: "Cross-platform apps with React Native and Expo, through to store release.",
    skills: [
      { name: "React Native", depth: "applied", projects: ["ocare"], note: "30+ screens" },
      { name: "Expo", depth: "applied", projects: ["ocare"] },
      { name: "Push Notifications", depth: "applied", projects: ["ocare"] },
      { name: "Offline-First Design", depth: "applied", projects: ["ocare"], note: "Retry queue · offline cache" },
      { name: "Context API", depth: "familiar" },
      { name: "Redux", depth: "familiar" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    summary: "Relational modelling, migrations and caching.",
    skills: [
      { name: "PostgreSQL", depth: "applied", projects: ["ocare"] },
      { name: "Redis", depth: "applied", projects: ["ocare"], note: "Dashboard metric caching" },
      { name: "MySQL", depth: "familiar" },
      { name: "MongoDB", depth: "familiar" },
      { name: "Firebase", depth: "familiar" },
    ],
  },
  {
    id: "realtime",
    label: "Messaging & Real-Time",
    summary: "Live chat, broadcasting and asynchronous messaging.",
    skills: [
      { name: "WebSocket", depth: "applied", projects: ["ocare"] },
      { name: "STOMP", depth: "applied", projects: ["ocare"] },
      { name: "RabbitMQ", depth: "familiar", projects: ["ocare"], note: "Part of the O'Care stack" },
    ],
  },
  {
    id: "ai",
    label: "AI & Computer Vision",
    summary: "Integrating AI capabilities into applications, plus computer-vision workflows.",
    skills: [
      { name: "AI Agent Applications", depth: "applied", projects: ["nexus-hub"] },
      { name: "Conversational AI", depth: "applied", projects: ["lisa", "nexus-hub"] },
      { name: "OpenCV", depth: "applied", projects: ["dyson-cyclone"] },
      { name: "Computer Vision", depth: "applied", projects: ["dyson-cyclone"] },
      { name: "LLM Integration", depth: "familiar" },
      { name: "Generative AI", depth: "familiar", note: "Plus Databricks coursework" },
      { name: "vLLM", depth: "familiar" },
    ],
  },
  {
    id: "testing",
    label: "Testing",
    summary: "Automated and manual testing across backend, mobile and APIs.",
    skills: [
      { name: "JUnit", depth: "applied", projects: ["ocare"] },
      { name: "Testcontainers", depth: "applied", projects: ["ocare"] },
      { name: "Jest", depth: "applied", projects: ["ocare"] },
      { name: "API Testing", depth: "applied", projects: ["ocare"] },
      { name: "Functional Testing", depth: "applied", projects: ["ocare"] },
      { name: "Integration Testing", depth: "applied", projects: ["ocare"] },
      { name: "Regression Testing", depth: "applied", projects: ["ocare"] },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & Tools",
    summary: "Day-to-day engineering tooling, release pipelines and cloud foundations.",
    skills: [
      { name: "Git", depth: "applied" },
      { name: "GitHub", depth: "applied" },
      { name: "Expo EAS", depth: "applied", projects: ["ocare"], note: "Store releases" },
      { name: "Flyway", depth: "applied", projects: ["ocare"], note: "16+ migrations" },
      { name: "Postman", depth: "applied" },
      { name: "YouTrack", depth: "applied", projects: ["ocare"] },
      { name: "Linux", depth: "applied" },
      { name: "Docker", depth: "familiar" },
      { name: "Docker Compose", depth: "familiar" },
      { name: "Figma", depth: "familiar" },
      { name: "AWS fundamentals", depth: "learning", note: "PayNet AWS re/Start" },
    ],
  },
];

export const depthMeta = {
  applied: { label: "Applied", description: "Hands-on professional project experience" },
  familiar: { label: "Familiar", description: "Narrower scope, academic use, or working within a stack" },
  learning: { label: "Learning", description: "Training, coursework or independent study" },
} as const;

/**
 * ENGINEERING IMPACT — personal contributions to the O'Care project.
 * Each figure is a separate measure; none overlap or combine.
 */
export interface Metric {
  value: number;
  suffix?: string;
  label: string;
  explain: string;
  group: "delivery" | "quality" | "scope";
}

export const metrics: Metric[] = [
  { value: 253, label: "Bugs resolved", group: "quality", explain: "Bugs I fixed and closed across the mobile app, backend and admin portal." },
  { value: 228, label: "Coding tasks with linked commits", group: "delivery", explain: "Tasks where my code changes are linked to the task through commits." },
  { value: 144, label: "Pull requests opened", group: "delivery", explain: "Pull requests I raised for code review." },
  { value: 122, label: "Pull requests merged", group: "delivery", explain: "Of the pull requests I opened, the number reviewed and merged." },
  { value: 300, suffix: "+", label: "Defects reported", group: "quality", explain: "Defects I found and logged during testing, separate from the bugs I resolved." },
  { value: 68, label: "Detailed issue investigations", group: "quality", explain: "Issues I investigated and documented in depth: cause, impact and fix." },
  { value: 622, label: "Completed YouTrack cards without linked commits", group: "delivery", explain: "Completed cards with no code commit attached, such as testing, investigation, specification and release work. Counted separately from coding tasks." },
  { value: 30, suffix: "+", label: "Mobile application screens", group: "scope", explain: "React Native / Expo screens I built or maintained." },
  { value: 16, suffix: "+", label: "Flyway database migrations", group: "scope", explain: "Versioned PostgreSQL schema migrations I wrote." },
  { value: 5, label: "User roles supported", group: "scope", explain: "Student, Parent, Teacher, Coordinator and Administrator, each with its own access rules." },
];

/** EXPERIENCE */
export const roles: Role[] = [
  {
    company: "OC Global Technology",
    title: "Full Stack Developer",
    start: "Jan 2026",
    end: "Present",
    current: true,
    summary:
      "Working on O'Care, a school safety and management platform: mobile development, backend development, administrative workflows, technical specifications, debugging and release activities.",
    points: [
      "Built and maintained 30+ React Native / Expo screens for student, parent, teacher and admin workflows",
      "Contributed to Spring Boot REST APIs, service-layer logic, JPA persistence and Flyway migrations",
      "Implemented and maintained JWT authentication and role-based access control across five roles",
      "Developed Next.js admin portal workflows: student records, CSV import, class assignment and case management",
      "Personally submitted O'Care v1.1 to Google Play and the Apple App Store through Expo EAS",
    ],
    tech: ["Java 21", "Spring Boot", "React Native", "Expo", "Next.js", "PostgreSQL", "Redis", "WebSocket"],
  },
  {
    company: "Imagine AI",
    title: "Software Engineer",
    start: "Sep 2025",
    end: "Jan 2026",
    summary:
      "Worked on AI-oriented software applications involving Java, Spring Boot, Python, React, conversational interfaces and computer vision.",
    points: [
      "Backend development with Java and Spring Boot, and frontend integration with React",
      "Conversational and document-based interfaces for AI applications",
      "Computer-vision workflows with Python and OpenCV",
    ],
    tech: ["Java", "Spring Boot", "Python", "React", "OpenCV"],
  },
  {
    company: "Imagine AI",
    title: "Software Engineering Intern",
    start: "Jul 2025",
    end: "Sep 2025",
    summary: "Contributed to frontend development, REST API integration, application enhancements, debugging and documentation.",
    points: [
      "Frontend development and REST API integration",
      "Application enhancements and debugging",
      "Technical documentation",
    ],
    tech: ["React", "REST APIs", "JavaScript"],
  },
];

/** EDUCATION & LEARNING — leave `date` undefined to hide it. */
export const education: Credential = {
  name: "Bachelor of Computer Science (Software Engineering) (Hons.)",
  issuer: "Universiti Tenaga Nasional (UNITEN)",
  type: "degree",
  date: undefined,
};

export const credentials: Credential[] = [
  {
    name: "AWS re/Start — Program Akar",
    issuer: "PayNet",
    type: "training",
    note: "Cloud fundamentals training programme, not an AWS certification",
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
