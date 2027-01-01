import type { MetadataRoute } from "next";
import { PRODUCTION_URL } from "@/lib/site";

const ROUTES: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/services/web-design", priority: 0.8 },
  { path: "/services/pos-solutions", priority: 0.8 },
  { path: "/services/ai-video-ads", priority: 0.8 },
  { path: "/services/author-growth", priority: 0.8 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.7 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(({ path, priority }) => ({
    url: `${PRODUCTION_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
