# Navenitha Jeganath — Software Engineering Portfolio

Personal portfolio for **Navenitha Jeganath**, a Software Engineer working across full-stack, mobile and AI application development.

It's built as an engineering showcase rather than a static résumé page. Project case studies explain the problem, the architecture and my contribution, and interactive demos show how I think about systems, APIs and access control.

---

## Overview

The site covers:

- **Who I am:** Software Engineer focused on Java/Spring Boot backends, React and Next.js web apps, React Native mobile apps and AI-powered features.
- **Selected work:** detailed case studies for O'Care (student safety platform), Nexus Hub (AI agent platform), Lisa (on-prem AI presenter) and Dyson & Cyclone (computer vision).
- **Engineering thinking:** an interactive architecture explorer, a REST API lifecycle simulator and a role-based access control explorer.
- **Experience and learning:** professional timeline, education and professional development.

All project visuals are recreated illustrations with fictional data. The repository contains no proprietary source code, internal systems, screenshots or personal data from any employer or client.

## Technology Stack

| Area | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, static generation) |
| Language | TypeScript (strict) |
| UI | React 19 |
| Styling | Tailwind CSS 4 with CSS-variable design tokens |
| Animation | [Motion](https://motion.dev) (Framer Motion) |
| Icons | [Lucide](https://lucide.dev) |
| Fonts | Geist Sans, Geist Mono, Instrument Serif (self-hosted) |
| Linting | ESLint (`eslint-config-next`) |
| Hosting | Vercel |

There's no backend and no database. The whole site is statically generated.

## Features

- **Animated character hero:** illustrated portrait with an entrance animation, idle float, cursor-reactive tilt, a speech bubble and floating technology chips
- **Engineering Impact dashboard:** animated counters for my O'Care contributions (bugs resolved, PRs, investigations and more), each with a hover or tap explanation
- **Dark-first design with a light theme**, a theme switcher that remembers the visitor's choice, and no flash of the wrong theme on load
- **Animated hero system map** you can hover or tap to trace connections
- **Interactive toolkit:** technologies grouped by category, honestly marked as *Applied*, *Familiar* or *Learning*, and linked to the projects where they were used
- **Project grid with filters** for All, Full-Stack, Backend, Mobile and AI / ML, with animated layout changes
- **Case-study pages** for every project. O'Care has a tabbed case study (Overview, Backend, Mobile, Admin, Security, Testing, Release) with deep links such as `/projects/ocare#security`
- **System architecture explorer:** clickable components with animated data flow
- **REST API simulator:** pick an endpoint, edit the body, change the caller's role and follow the request through each layer (201, 400, 401, 403 and 404 paths). Runs entirely in the browser.
- **RBAC explorer:** authentication, then role resolution, then a permission check, with access granted or denied
- **Code playground:** a syntax-highlighted Spring Boot example and a live React + TypeScript component
- **Accessible and responsive:** semantic HTML, keyboard navigation, skip link, `prefers-reduced-motion` support and mobile-specific layouts
- **SEO-ready:** metadata, Open Graph image, JSON-LD, sitemap, robots.txt and favicon

## Installation

Requires **Node.js 20.9 or newer** and npm.

```bash
git clone https://github.com/Navenitha/<repository-name>.git
cd <repository-name>
npm install
```

## Local Development

```bash
npm run dev          # start the dev server at http://localhost:3000
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type-check with TypeScript |

## Deployment

**Live site:** https://navenitha.github.io/navenitha-dev-portfolio/

### GitHub Pages (current)

The live site is a static export served from the `gh-pages` branch.

```bash
GITHUB_PAGES=true npm run build   # outputs the static site to /out
touch out/.nojekyll               # lets GitHub Pages serve the _next folder
```

Publish the contents of `out/` to the `gh-pages` branch. In the repository, **Settings → Pages** should show **Deploy from a branch → gh-pages / (root)**.

### Vercel (alternative)

The project also deploys to **Vercel** with no environment variables.

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. Choose **Add New → Project** and import this repository.
3. Keep the detected Next.js defaults and click **Deploy**.
4. Put the production URL in `lib/site.ts` → `url` (used for SEO and Open Graph), then commit. Vercel redeploys on every push to `main`.
5. Optional: add a custom domain under **Project → Settings → Domains**.

You can also host it anywhere that runs Node.js: `npm run build`, then `npm run start`.

## Updating Content

All content lives in three files. The components read from them.

| File | Contents |
| --- | --- |
| `lib/site.ts` | Name, title, email, LinkedIn, site URL, SEO keywords, navigation |
| `lib/profile.ts` | Skills, experience timeline, education, credentials |
| `lib/projects.ts` | Projects and full case-study text |

- **Resume:** replace `public/resume.pdf`, keeping the same file name.
- **Character artwork:** images live in `public/character/`. Paths and the greeting text are set in `lib/site.ts` → `character`.
- **Impact figures:** `lib/profile.ts` → `metrics`.
- **Contact form:** messages are delivered by [FormSubmit](https://formsubmit.co) to the address in `lib/site.ts` → `email`. The first submission sends a one-time activation email to that inbox. Click its link once, and every later message arrives directly. Optional: paste the random alias FormSubmit gives you into `formEndpoint` to keep your address out of the request.
- **Projects:** each project has `categories` (filters), `featured`, `visible` and `sections` (case-study body). Every visible project gets a page at `/projects/<slug>`.
- **Placeholders:** search the code for `PLACEHOLDER` and `VERIFY` to find values that still need confirming.

## Project Structure

```
app/                     Routes, layout, metadata, OG image, sitemap, global styles
  projects/[slug]/       Statically generated case-study pages
components/
  layout/                Navbar, footer, theme provider
  sections/              Home page sections
  demos/                 Architecture, API and RBAC demos, code highlighter
  projects/              Project cards, diagrams, case-study navigation
  mockups/               Recreated, illustrative interface mockups
  ui/                    Shared UI primitives
lib/                     Content and TypeScript types
public/                  Static assets (resume)
```

## Contact

- Email: navenithajeganath9497@gmail.com
- LinkedIn: [linkedin.com/in/navenitha-jeganath-544bb722b](https://www.linkedin.com/in/navenitha-jeganath-544bb722b)

---

© Navenitha Jeganath. Code may be used as a reference. Please don't republish the personal content as your own.
