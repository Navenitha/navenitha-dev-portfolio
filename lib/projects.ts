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
    subtitle: "Student Safety & Management Platform",
    summary:
      "A student safety and management platform with mobile apps for the school community and a web portal for administrators — SOS, real-time communication, announcements and case management.",
    categories: ["full-stack", "mobile", "backend"],
    primaryCategory: "Full-Stack · Mobile",
    tech: [
      "Java 21",
      "Spring Boot 3.4",
      "Spring Data JPA",
      "Hibernate",
      "PostgreSQL",
      "Flyway",
      "React Native",
      "Expo",
      "Next.js",
      "RabbitMQ",
      "WebSocket / STOMP",
      "JWT",
      "RBAC",
    ],
    featured: true,
    visible: true,
    mockup: "ocare",
    role: "Substantial contributor — mobile, backend, requirements & release",
    context:
      "Team project. I made substantial contributions across mobile development, backend functionality, requirements and workflow planning, and the v1.1 store release. The platform's overall architecture and some backend, AI and infrastructure responsibilities were shared with or led by other team members.",
    highlights: [
      "Built React Native screens and flows with Expo",
      "Implemented Spring Boot APIs, business logic and JPA persistence",
      "Prepared requirements and technical specifications",
      "Shipped v1.1 to Google Play and the App Store via Expo EAS",
    ],
    architecture: [
      {
        label: "Clients",
        nodes: [
          { name: "Mobile app", detail: "React Native · Expo" },
          { name: "Admin portal", detail: "Next.js" },
        ],
      },
      {
        label: "Application",
        nodes: [
          { name: "REST API", detail: "Spring Boot 3.4 · Java 21" },
          { name: "Auth & RBAC", detail: "JWT · role-based access" },
          { name: "Real-time", detail: "WebSocket · STOMP" },
        ],
      },
      {
        label: "Data & messaging",
        nodes: [
          { name: "PostgreSQL", detail: "Spring Data JPA · Hibernate · Flyway" },
          { name: "Message broker", detail: "RabbitMQ" },
        ],
      },
    ],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        body: [
          "O'Care brings student safety and day-to-day school management into one platform. Students and other school users work in a mobile app, while administrators manage the platform from a web portal.",
          "The feature set covers SOS alerts, real-time communication, a student diary, posts and announcements, notifications, AI-assisted case management and school safety workflows — all scoped by user role.",
        ],
      },
      {
        id: "problem",
        title: "Problem & purpose",
        body: [
          "Safety concerns, everyday communication and administrative follow-up often live in separate channels. That makes it harder to respond quickly and to keep a clear record of what happened next.",
          "O'Care's purpose is to give each role a focused tool: a fast way to raise an alert or share information on mobile, and a structured place for administrators to manage cases, users and announcements.",
        ],
      },
      {
        id: "architecture",
        title: "System architecture",
        body: [
          "At a high level, mobile and web clients talk to a Spring Boot REST API secured with JWT and role-based access control. PostgreSQL is the system of record, with schema changes managed through Flyway migrations. Real-time features use WebSocket/STOMP, and RabbitMQ supports asynchronous messaging.",
          "The diagram here is an illustrative, simplified view of those layers — not the production architecture.",
        ],
      },
      {
        id: "responsibilities",
        title: "My responsibilities",
        body: [
          "My work spanned planning, implementation and release. I did not design or build the platform alone; the points below are the areas I contributed to within the team.",
        ],
        bullets: [
          "Requirements analysis and technical specification preparation",
          "Planning application workflows across user roles",
          "React Native mobile application development",
          "Backend development with Java and Spring Boot",
          "REST API integration between the mobile app and backend",
          "Business logic and database functionality with PostgreSQL and Spring Data JPA",
          "Role-based application functionality",
          "Debugging and deployment activities",
          "Preparing and submitting version 1.1 to Google Play and the Apple App Store through Expo EAS",
        ],
      },
      {
        id: "mobile",
        title: "Mobile application development",
        body: [
          "On mobile I worked in React Native with Expo, building screens and flows and connecting them to the backend REST APIs. Because the app serves several roles, a good part of the work was making sure each role sees the right navigation, actions and data.",
          "For release 1.1 I prepared and submitted builds through Expo Application Services (EAS) to both Google Play and the Apple App Store.",
        ],
      },
      {
        id: "backend",
        title: "Backend implementation",
        body: [
          "On the backend I contributed Spring Boot endpoints, service-layer business logic and persistence using Spring Data JPA and Hibernate against PostgreSQL. The typical shape is a controller that validates and maps a request, a service that applies the rules and role checks, and a repository that handles data access.",
        ],
      },
      {
        id: "challenges",
        title: "Engineering considerations",
        body: [
          "A platform like this puts a few constraints front and centre, and they shaped how features were planned and built:",
        ],
        bullets: [
          "Role-aware behaviour end-to-end — the same feature can mean different screens, permissions and data for different users.",
          "Keeping mobile and API contracts in step as features evolve on both sides.",
          "Safety-related flows such as SOS need to be simple to trigger and clear in what happens next.",
          "Shipping to two app stores means planning builds, versioning and review requirements around the release.",
        ],
      },
      {
        id: "visuals",
        title: "Interface illustrations",
        body: [
          "The screens shown are recreated illustrations using fictional data. They are not production screenshots and contain no real student or school information.",
        ],
      },
      {
        id: "learnings",
        title: "Key learnings",
        body: [],
        bullets: [
          "Turning requirements into concrete workflows before writing code saves rework across mobile and backend.",
          "Role-based access is easiest to reason about when it is enforced at the API, not only hidden in the UI.",
          "A store release is its own piece of engineering work — builds, versioning and submission all need planning.",
        ],
      },
    ],
  },
  {
    slug: "nexus-hub",
    name: "Nexus Hub",
    subtitle: "AI Agent Platform",
    summary:
      "An AI-agent-oriented application combining a React frontend, Java/Spring Boot services and Python-based AI workflows.",
    categories: ["full-stack", "backend", "ai-ml"],
    primaryCategory: "Full-Stack · AI",
    tech: ["Java", "Spring Boot", "Python", "React"],
    featured: true,
    visible: true,
    mockup: "nexus",
    role: "Contributor — Java/Spring Boot, Python and React",
    context:
      "Team project. My contributions involved Java/Spring Boot, Python and React. Specific AI models, agent frameworks and infrastructure are intentionally not described here.",
    highlights: [
      "Worked across a React UI, Spring Boot services and Python components",
      "Focus on application engineering and system integration",
      "Connected user-facing flows to AI-related workflows",
    ],
    architecture: [
      {
        label: "Interface",
        nodes: [{ name: "Web app", detail: "React" }],
      },
      {
        label: "Application services",
        nodes: [{ name: "Platform API", detail: "Java · Spring Boot" }],
      },
      {
        label: "AI workflows",
        nodes: [{ name: "Agent services", detail: "Python" }],
      },
    ],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        body: [
          "Nexus Hub is an AI-agent-oriented application. Users interact through a React interface; Java/Spring Boot services provide the application backend; and Python components handle AI-related workflows.",
        ],
      },
      {
        id: "architecture",
        title: "How the pieces relate",
        body: [
          "From an application-engineering point of view the system has three layers: the frontend that people use, backend services that own application logic and data, and AI-related services that the backend coordinates with. The interesting work sits at the boundaries — defining what each layer is responsible for and how requests move between them.",
          "The diagram is an illustrative view of that separation, not the production design.",
        ],
      },
      {
        id: "responsibilities",
        title: "My contributions",
        body: [
          "My work on Nexus Hub involved Java/Spring Boot, Python and React — contributing to backend services, frontend integration and the connection between them and the AI-related functionality, as part of the team.",
        ],
      },
      {
        id: "learnings",
        title: "Key learnings",
        body: [],
        bullets: [
          "Clear contracts between a Java backend and Python services make a polyglot system easier to work on.",
          "AI features still need ordinary, solid application engineering around them — state, errors and UX.",
        ],
      },
    ],
  },
  {
    slug: "lisa",
    name: "Lisa",
    subtitle: "On-Prem AI Presenter",
    summary:
      "A desktop AI presentation application that runs on-premises — open a document, chat about it, and hear responses with text-to-speech.",
    categories: ["full-stack", "ai-ml"],
    primaryCategory: "Desktop · AI",
    tech: ["Electron", "FastAPI", "Python", "PDF processing", "Chat", "Text-to-Speech"],
    featured: true,
    visible: true,
    mockup: "lisa",
    role: "Contributor — team project",
    // VERIFY: describe your specific contribution scope here (e.g. which layer you worked on).
    context:
      "Team project. I contributed to the application's development; components I did not implement myself are described only at the level of how the application works.",
    highlights: [
      "Electron desktop shell with a Python/FastAPI service layer",
      "Document interaction with PDF processing",
      "Chat-based interaction with voice output",
    ],
    architecture: [
      {
        label: "Desktop",
        nodes: [{ name: "Presenter app", detail: "Electron" }],
      },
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
          "Lisa is an on-premises AI presentation application. A user loads a document, interacts with it through chat, and the application can respond with voice output — all within a desktop app rather than a hosted web service.",
        ],
      },
      {
        id: "workflow",
        title: "Application workflow",
        body: ["At a high level, a session follows four steps:"],
        bullets: [
          "Load — a PDF is opened in the Electron app and passed to the local Python service for processing.",
          "Ask — the user chats about the document from the desktop interface.",
          "Respond — the FastAPI service returns a response to the app.",
          "Present — the response is shown and can be spoken aloud using text-to-speech.",
        ],
      },
      {
        id: "responsibilities",
        title: "My contributions",
        body: [
          "I contributed to Lisa as part of the team. This case study explains how the application fits together rather than claiming ownership of individual components.",
        ],
      },
      {
        id: "learnings",
        title: "Key learnings",
        body: [],
        bullets: [
          "Running on-prem changes the design: the desktop app and local services have to be packaged and started together.",
          "A local HTTP API (FastAPI) is a clean boundary between an Electron UI and Python processing.",
        ],
      },
    ],
  },
  {
    slug: "dyson-cyclone",
    name: "Dyson & Cyclone",
    subtitle: "Computer Vision Projects",
    summary:
      "Computer-vision work involving monitoring, image validation, annotation and real-time processing workflows with Python and OpenCV.",
    categories: ["ai-ml"],
    primaryCategory: "AI · Computer Vision",
    tech: ["Python", "OpenCV", "Computer Vision"],
    featured: true,
    visible: true,
    mockup: "vision",
    role: "Contributor — Python / OpenCV workflows",
    context:
      "Professional computer-vision work. Model architectures, datasets and accuracy figures are intentionally not described.",
    highlights: [
      "Monitoring and real-time processing workflows",
      "Image validation and annotation",
      "Python and OpenCV",
    ],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        body: [
          "Dyson and Cyclone are computer-vision projects covering monitoring, image validation, annotation and real-time processing workflows, built with Python and OpenCV.",
        ],
      },
      {
        id: "concepts",
        title: "Workflow concepts",
        body: [
          "The illustrative dashboard shows the kinds of stages these workflows involve. It uses fictional data and does not represent real results.",
        ],
        bullets: [
          "Capture — frames arrive from a camera or image source.",
          "Process — OpenCV handles image operations such as resizing, colour conversion and region extraction.",
          "Validate — images are checked against expected conditions before they move on.",
          "Annotate — regions of interest are labelled for review or downstream use.",
          "Monitor — results are surfaced so a person can follow what is happening in real time.",
        ],
      },
      {
        id: "responsibilities",
        title: "My contributions",
        body: [
          "I worked with Python and OpenCV on these workflows as part of the team.",
        ],
      },
      {
        id: "learnings",
        title: "Key learnings",
        body: [],
        bullets: [
          "Real-time processing is as much about the pipeline around the image as the image operation itself.",
          "Validation and annotation steps make computer-vision output easier for people to trust and review.",
        ],
      },
    ],
  },

  // ── Secondary projects ───────────────────────────────────────────
  // Hidden until confirmed against your resume. Fill in the details and
  // set `visible: true` to show them under "More projects".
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
