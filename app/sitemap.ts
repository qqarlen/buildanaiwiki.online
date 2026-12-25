import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Required for output: "export" in Next 16 — generated at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const now = new Date();

  const pages: { path: string; priority: number; freq: string }[] = [
    { path: "/", priority: 1.0, freq: "daily" },
    { path: "/codes", priority: 0.95, freq: "daily" },
    { path: "/which-game", priority: 0.9, freq: "weekly" },
    { path: "/build-calculator", priority: 0.9, freq: "weekly" },
    { path: "/power-planner", priority: 0.9, freq: "weekly" },
    { path: "/parts", priority: 0.9, freq: "weekly" },
    { path: "/beginner-guide", priority: 0.85, freq: "weekly" },
    { path: "/guide", priority: 0.85, freq: "weekly" },
    { path: "/properties", priority: 0.85, freq: "weekly" },
    { path: "/rocket-program", priority: 0.9, freq: "daily" },
    { path: "/santas-workshop", priority: 0.9, freq: "daily" },
    { path: "/updates", priority: 0.8, freq: "daily" },
    { path: "/gamepasses", priority: 0.75, freq: "weekly" },
    { path: "/about", priority: 0.4, freq: "monthly" },
    { path: "/contact", priority: 0.4, freq: "monthly" },
    { path: "/privacy-policy", priority: 0.2, freq: "yearly" },
    { path: "/terms-of-service", priority: 0.2, freq: "yearly" },
  ];

  return pages.map((p) => ({
    url: `${base}${p.path}`,
    lastModified: now,
    changeFrequency: p.freq as MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: p.priority,
  }));
}
