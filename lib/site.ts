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

  // PLACEHOLDER — replace with the professional email on your resume
  email: "your.email@example.com",

  // PLACEHOLDER — replace with your LinkedIn profile URL from your resume
  linkedin: "https://www.linkedin.com/in/your-profile",

  // Put your resume at /public/resume.pdf (keep this name, or change it here)
  resumePath: "/resume.pdf",

  // PLACEHOLDER — set to your Vercel / custom domain after deploying (used for SEO + Open Graph)
  url: "https://navenitha.vercel.app",

  // Optional: city shown in the footer. Leave empty to hide.
  location: "",

  description:
    "Navenitha Jeganath is a Software Engineer building full-stack applications, mobile experiences and AI-powered solutions with Java, Spring Boot, React, React Native, Next.js and PostgreSQL.",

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
  { id: "about", label: "About" },
  { id: "toolkit", label: "Toolkit" },
  { id: "work", label: "Work" },
  { id: "engineering", label: "Engineering" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
] as const;
