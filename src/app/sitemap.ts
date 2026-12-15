import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

const routes = [
  "/",
  "/about",
  "/academics",
  "/academics/iit-jee-foundation",
  "/academics/technology",
  "/facilities",
  "/student-life",
  "/management",
  "/gallery",
  "/admissions",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteConfig.domain.confirmedOrigin;

  // Canonical sitemap URLs are emitted once siteConfig.domain.confirmedOrigin is set.
  if (!origin) {
    return [];
  }

  const now = new Date();
  return routes.map((route) => ({
    url: `${origin}${route === "/" ? "" : route}`,
    lastModified: now,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.startsWith("/academics") ? 0.85 : 0.8,
  }));
}
