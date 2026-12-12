import type { NextConfig } from "next";

// Static export: all 26 pages are prerendered (no SSR/ISR needed). Deploys to Cloudflare Pages.
// sitemap.xml / robots.txt are generated at build time by app/sitemap.ts and app/robots.ts.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
};

export default nextConfig;
