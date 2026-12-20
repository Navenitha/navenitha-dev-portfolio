import type { NextConfig } from "next";

/**
 * Two deployment modes:
 * - Default (Vercel / `npm start`): a normal Next.js build.
 * - GitHub Pages: `GITHUB_PAGES=true npm run build` produces a static site in /out,
 *   served from https://<user>.github.io/<repo>/ (hence the base path).
 */
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? process.env.PAGES_BASE_PATH ?? "/navenitha-dev-portfolio" : "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(isPages && {
    output: "export",
    basePath,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};

export default nextConfig;
