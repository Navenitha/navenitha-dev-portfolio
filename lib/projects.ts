import type { Project, ProjectCategory } from "./types";

/**
 * PROJECT CONTENT
 * ───────────────
 * All case-study text lives here. It is written to describe contributions
 * conservatively — review every line against your own records and your
 * resume. Anything marked `VERIFY` is inferred from the brief and should be
 * confirmed or edited before you publish.
 *
 * Visuals for each project are recreated illustrations with fictional data
 * (see components/mockups). No proprietary code, screenshots or data.
 */

export const categoryLabels: Record<ProjectCategory | "all", string> = {
  all: "All Projects",
  "full-stack": "Full-Stack",
  backend: "Backend",
  mobile: "Mobile",
  "ai-ml": "AI / Machine Learning",
};

export const projects: Project[] = [
  {
    slug: "ocare",
    name: "O'Care",
    subtitle: "School Safety & Management Platform",
    summary:
      "A school safety and management platform with mobile apps for students, parents and teachers, and an admin portal for school management and student safety workflows.",
    categories: ["full-stack", "mobile", "backend"],
    primaryCategory: "Full-Stack · Mobile · Backend",
    tech: [
      "Java 21",
      "Spring Boot 3.4",
      "Spring MVC",
      "Spring Data JPA",
      "Spring Security",
      "Hibernate",
      "Maven",
      "PostgreSQL",
      "Flyway",
      "Redis",
      "React Native",
      "Expo",
      "Next.js",
      "WebSocket",
      "STOMP",
      "RabbitMQ",
    ],
    featured: true,
    visible: true,
    mockup: "ocare",
    role: "Full Stack Developer: mobile, backend, admin portal, security, testing and release",
    context:
      "Team project at OC Global Technology. The tabs below describe my own contributions. The platform's overall architecture and some components were shared with or led by other team members. All figures are my personal contributions, not company-wide totals.",
    highlights: [
      "Built and maintained 30+ React Native / Expo screens",
      "Spring Boot APIs, JPA persistence and 16+ Flyway migrations",
      "JWT + RBAC across 5 roles; resolved 13 security and access-control issues",
      "Personally submitted v1.1 to Google Play and the App Store",
    ],
    tabs: ["Overview", "Backend", "Mobile", "Admin", "Security", "Testing", "Release"],
    architecture: [
      {
        label: "Clients",
        nodes: [
          { name: "Mobile app", detail: "React Native · Expo" },
          { name: "Admin portal", detail: "Next.js" },
        ],
      },
      {
        label: "Security layer",
        nodes: [
          { name: "JWT authentication", detail: "Spring Security" },
          { name: "Role-based access", detail: "5 roles · school scoping" },
        ],
      },
      {
        label: "Application",
        nodes: [
          { name: "REST API", detail: "Spring Boot 3.4 · Spring MVC" },
          { name: "Service layer", detail: "Business rules" },
          { name: "Real-time", detail: "WebSocket · STOMP · RabbitMQ" },
        ],
      },
      {
        label: "Data",
        nodes: [
          { name: "Spring Data JPA", detail: "Hibernate" },
          { name: "PostgreSQL", detail: "Flyway migrations" },
          { name: "Redis", detail: "Dashboard metric cache" },
        ],
      },
    ],
    sections: [
      {
        id: "overview",
        tab: "Overview",
        title: "Project overview",
        body: [
          "O'Care brings school safety and day-to-day school management into one platform. Students, parents and teachers use mobile apps; school staff manage the platform from a Next.js admin portal.",
          "Features include SOS alerts, real-time messaging, student diaries, announcements, push notifications, case management and AI-flagged content review, each scoped by role and by school.",
        ],
      },
      {
        id: "architecture",
        tab: "Overview",
        title: "System architecture",
        body: [
          "Mobile and web clients call a Spring Boot REST API. Every request first passes a security layer (JWT authentication and role-based access control) before the service layer applies business rules. Spring Data JPA and Hibernate persist data in PostgreSQL, with schema changes versioned through Flyway. Redis caches dashboard metrics, and real-time features run over WebSocket/STOMP with RabbitMQ.",
          "The diagram is an illustrative, simplified view, not the production infrastructure.",
        ],
      },
      {
        id: "backend",
        tab: "Backend",
        title: "Backend development",
        body: [],
        bullets: [
          "Contributed to REST API development with Java 21 and Spring Boot 3.4.",
          "Implemented service-layer business logic and data persistence with Spring Data JPA and Hibernate.",
          "Worked on school administration, student management, SOS alerts, case management, announcements and messaging workflows.",
          "Contributed to database development with PostgreSQL and 16+ Flyway migrations.",
          "Worked with Redis caching for dashboard metrics.",
        ],
      },
      {
        id: "realtime",
        tab: "Backend",
        title: "Real-time communication",
        body: ["Chat and live updates run over WebSocket and STOMP. My work on reliability:"],
        bullets: [
          "Database-level pagination, so long conversations load in pages and not all at once.",
          "Post-commit message broadcasting, so a message is pushed to subscribers only after it is safely saved.",
          "Accurate read receipts.",
        ],
      },
      {
        id: "mobile",
        tab: "Mobile",
        title: "Mobile development",
        body: [],
        bullets: [
          "Built and maintained 30+ React Native and Expo screens.",
          "Supported student, parent, teacher and administrative workflows.",
          "Worked on SOS alerts, diaries, announcements, messaging and push notifications.",
          "Implemented offline-first messaging with a persisted retry queue and an offline cache, so messages written without a connection are kept and sent later.",
          "Contributed to the Student V2 redesign with Light and Dark themes.",
        ],
      },
      {
        id: "admin",
        tab: "Admin",
        title: "Administrative portal",
        body: ["Developed and enhanced Next.js workflows that school staff use to run the platform:"],
        bullets: [
          "Student records",
          "CSV import of student data",
          "Class assignment",
          "Case management",
          "Review of AI-flagged content",
        ],
      },
      {
        id: "security",
        tab: "Security",
        title: "Security and access control",
        body: [
          "A school platform holds data about children, so who can see what matters as much as any feature. I implemented and maintained JWT authentication and role-based access control for five roles: Student, Parent, Teacher, Coordinator and Administrator.",
        ],
        bullets: [
          "Investigated and resolved 13 security and access-control issues.",
          "Data isolation between schools: making sure a user can only reach records belonging to their own school.",
          "Identity protection for anonymous posts: making sure anonymous content can't be traced back to its author through the API.",
          "Rate limiting: closing a path that let requests get around the rate limit.",
        ],
      },
      {
        id: "isolation",
        tab: "Security",
        title: "Why school-level isolation matters",
        body: [
          "Many schools share one platform, so the boundary between schools has to be enforced on the server for every query, not just hidden in the interface. A single missed check can expose one school's student data to another. Treating the school as part of every authorisation decision is what keeps the whole system trustworthy.",
        ],
      },
      {
        id: "testing",
        tab: "Testing",
        title: "Testing and quality",
        body: [],
        bullets: [
          "Resolved 253 bugs.",
          "Reported 300+ defects found during testing.",
          "Documented 68 detailed issue investigations.",
          "Performed unit, functional, integration and regression testing.",
          "Used JUnit and Testcontainers for backend tests and Jest for JavaScript and TypeScript.",
        ],
      },
      {
        id: "release",
        tab: "Release",
        title: "Production release",
        body: [],
        bullets: [
          "Contributed to production deployment activities using Expo Application Services (EAS).",
          "Personally submitted O'Care v1.1 to Google Play and the Apple App Store.",
          "Troubleshot and resolved an Android R8 build issue that was blocking the release build.",
        ],
      },
    ],
  },
  {
    slug: "nexus-hub",
    name: "Nexus Hub",
    subtitle: "AI Agent Platform",
    summary:
      "An AI-agent-oriented application combining a React frontend, Java/Spring Boot backend services and Python-based AI workflows.",
    categories: ["full-stack", "backend", "ai-ml"],
    primaryCategory: "Full-Stack · AI",
    tech: ["Java", "Spring Boot", "Python", "React"],
    featured: true,
    visible: true,
    mockup: "nexus",
    role: "Software Engineer: backend, integration and enhancements",
    context:
      "Team project at Imagine AI. Specific AI models, agent frameworks and infrastructure are intentionally not described here.",
    highlights: [
      "Backend development with Java and Spring Boot",
      "React frontend integrated with backend services",
      "Worked across application services and AI capabilities",
    ],
    architecture: [
      { label: "Interface", nodes: [{ name: "Web app", detail: "React" }] },
      { label: "Application services", nodes: [{ name: "Platform API", detail: "Java · Spring Boot" }] },
      { label: "AI workflows", nodes: [{ name: "Agent services", detail: "Python" }] },
    ],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        body: [
          "Nexus Hub is an AI-agent-oriented application. People work in a React interface, Java/Spring Boot services provide the application backend, and Python components handle AI workflows.",
        ],
      },
      {
        id: "architecture",
        title: "How the pieces relate",
        body: [
          "The system has three layers: the frontend people use, backend services that own application logic and data, and AI services that the backend coordinates with. Most of the interesting work happens where the layers meet.",
          "The diagram is an illustrative view, not the production design.",
        ],
      },
      {
        id: "responsibilities",
        title: "My contributions",
        body: [],
        bullets: [
          "Backend application development with Java and Spring Boot.",
          "API integration and application workflows.",
          "Frontend and backend integration with React.",
          "Collaboration across application services and AI capabilities.",
          "Debugging and application enhancements.",
        ],
      },
    ],
  },
  {
    slug: "lisa",
    name: "Lisa AI Presenter",
    subtitle: "On-Premise AI Avatar Platform",
    summary:
      "A desktop AI presentation application that runs on-premises: open a document, interact through chat and receive spoken responses.",
    categories: ["full-stack", "ai-ml"],
    primaryCategory: "Desktop · AI",
    tech: ["Python", "FastAPI", "Electron", "React", "PDF processing", "Text-to-Speech"],
    featured: true,
    visible: true,
    mockup: "lisa",
    role: "Software Engineer: integration and interface enhancements",
    context: "Team project at Imagine AI. The case study explains how the application works and the parts I worked on.",
    highlights: [
      "PDF processing and document-based interaction",
      "Chat functionality with text-to-speech output",
      "Application integration and UI enhancements",
    ],
    architecture: [
      { label: "Desktop", nodes: [{ name: "Presenter app", detail: "Electron · React" }] },
      {
        label: "Local services",
        nodes: [
          { name: "API", detail: "FastAPI · Python" },
          { name: "Documents", detail: "PDF processing" },
          { name: "Voice", detail: "Text-to-Speech" },
        ],
      },
    ],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        body: [
          "Lisa is an on-premises AI presenter. A user opens a document, asks about it in chat, and hears the answer spoken aloud by an avatar, all inside a desktop app rather than a hosted web service.",
        ],
      },
      {
        id: "workflow",
        title: "Application workflow",
        body: ["A session follows four steps:"],
        bullets: [
          "Load: a PDF is opened in the Electron app and processed by the local Python service.",
          "Ask: the user chats about the document.",
          "Respond: the FastAPI service returns an answer.",
          "Present: the answer is shown and spoken with text-to-speech.",
        ],
      },
      {
        id: "responsibilities",
        title: "My contributions",
        body: [],
        bullets: [
          "PDF processing and document-based interactions.",
          "Chat functionality.",
          "Text-to-speech integration.",
          "Application integration and user-interface enhancements.",
        ],
      },
    ],
  },
  {
    slug: "dyson-cyclone",
    name: "Dyson & Cyclone",
    subtitle: "Computer Vision Monitoring",
    summary:
      "Computer-vision work covering monitoring, image validation, annotation and real-time processing with Python and OpenCV.",
    categories: ["ai-ml"],
    primaryCategory: "AI · Computer Vision",
    tech: ["Python", "OpenCV", "Computer Vision"],
    featured: true,
    visible: true,
    mockup: "vision",
    role: "Software Engineer: Python / OpenCV workflows",
    context: "Professional computer-vision work at Imagine AI. Model architectures, datasets and accuracy figures are intentionally not described.",
    highlights: ["Image annotation and detection validation", "Image processing and monitoring", "Troubleshooting computer-vision output"],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        body: [
          "Dyson and Cyclone are computer-vision projects covering monitoring, image validation, annotation and real-time processing, built with Python and OpenCV.",
        ],
      },
      {
        id: "concepts",
        title: "The pipeline",
        body: ["The illustrative dashboard uses fictional data. The work follows four stages:"],
        bullets: [
          "Capture: frames arrive from a camera or image source.",
          "Process: OpenCV handles operations such as resizing, colour conversion and region extraction.",
          "Validate: detections are checked against expected conditions.",
          "Annotate: regions of interest are labelled for review.",
        ],
      },
      {
        id: "responsibilities",
        title: "My contributions",
        body: [],
        bullets: [
          "Image annotation.",
          "Detection validation.",
          "Image processing.",
          "Monitoring-related computer-vision functionality.",
          "Troubleshooting computer-vision outputs.",
        ],
      },
    ],
  },

  {
    slug: "gatherwave",
    name: "GatherWave",
    subtitle: "PLACEHOLDER — one-line description from resume",
    summary: "PLACEHOLDER — short description from resume.",
    categories: ["full-stack"],
    primaryCategory: "Full-Stack",
    tech: [],
    featured: false,
    visible: false,
    mockup: "generic",
    role: "PLACEHOLDER",
    context: "PLACEHOLDER",
    highlights: [],
    sections: [],
  },
  {
    slug: "movie-ticket-booking",
    name: "Movie Ticket Booking System",
    subtitle: "PLACEHOLDER — one-line description from resume",
    summary: "PLACEHOLDER — short description from resume.",
    categories: ["full-stack"],
    primaryCategory: "Full-Stack",
    tech: [],
    featured: false,
    visible: false,
    mockup: "generic",
    role: "PLACEHOLDER",
    context: "PLACEHOLDER",
    highlights: [],
    sections: [],
  },
  {
    slug: "obesity-levels-analysis",
    name: "Obesity Levels Analysis",
    subtitle: "PLACEHOLDER — machine learning analysis",
    summary: "PLACEHOLDER — short description from resume.",
    categories: ["ai-ml"],
    primaryCategory: "Machine Learning",
    tech: [],
    featured: false,
    visible: false,
    mockup: "generic",
    role: "PLACEHOLDER",
    context: "PLACEHOLDER",
    highlights: [],
    sections: [],
  },
];

export const visibleProjects = projects.filter((p) => p.visible);
export const getProject = (slug: string) => visibleProjects.find((p) => p.slug === slug);
