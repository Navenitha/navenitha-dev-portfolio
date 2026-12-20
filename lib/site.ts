/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIG — the main file to edit.
 *  Every value marked `PLACEHOLDER` must be replaced with the
 *  verified detail from your resume before publishing.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: "Navenitha Jeganath",
  shortName: "Navenitha",
  initials: "NJ",
  title: "Software Engineer",
  tagline: "Full-Stack, Mobile & AI Development",

  email: "navenithajeganath9497@gmail.com",
  linkedin: "https://www.linkedin.com/in/navenitha-jeganath-544bb722b",

  // Contact form delivery (FormSubmit). Leave empty to send to `email`.
  // Optional: after activating, paste the random alias FormSubmit gives you here
  // so your address isn't visible in the form's request.
  formEndpoint: "",

  // Put your resume at /public/resume.pdf (keep this name, or change it here)
  resumePath: "/resume.pdf",

  // Live site address (used for SEO, sitemap and Open Graph). Change it if you move to Vercel or a custom domain.
  url: "https://navenitha.github.io/navenitha-dev-portfolio",

  // Optional: city shown in the footer. Leave empty to hide.
  location: "",

  description:
    "Navenitha Jeganath is a Software Engineer building full-stack applications, mobile experiences and AI-powered solutions with Java, Spring Boot, React Native, Next.js, PostgreSQL and Python.",

  /**
   * Cartoon character artwork. Put the image files in /public/character/
   * and set the paths here (PNG or WebP with a transparent background works best).
   * While a value is null, that spot shows the animated system map instead.
   */
  character: {
    hero: "/character/navenitha.webp" as string | null,
    heroAlt: "Cartoon illustration of Navenitha Jeganath in a dark blazer, smiling",
    contact: "/character/navenitha-sm.webp" as string | null,
    contactAlt: "Cartoon illustration of Navenitha Jeganath",
    greeting: "Hi! I build full-stack, mobile and AI applications.",
  },

  keywords: [
    "Software Engineer",
    "Full-Stack Developer",
    "Java Developer",
    "Spring Boot Developer",
    "React Developer",
    "React Native Developer",
    "Next.js",
    "AI Application Development",
    "Navenitha Jeganath",
  ],
} as const;

export const navItems = [
  { id: "impact", label: "Impact" },
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "work", label: "Work" },
  { id: "engineering", label: "Architecture" },
  { id: "toolkit", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;
