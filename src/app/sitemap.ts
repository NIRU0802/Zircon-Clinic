import type { MetadataRoute } from "next";
import { treatments } from "@/data/treatments";
import { SITE_URL } from "@/utils/seo";

// Change this date ONLY when page content really changes.
const CONTENT_UPDATED = new Date("2026-12-04");

const staticPages: Array<{ path: string; priority: number }> = [
  { path: "", priority: 1 },
  { path: "treatments", priority: 0.95 },
  { path: "contact", priority: 0.9 },
  { path: "about", priority: 0.8 },
  { path: "pricing", priority: 0.8 },
  { path: "blog", priority: 0.6 },
  { path: "gallery", priority: 0.6 },
  { path: "privacy", priority: 0.3 },
  { path: "terms", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticUrls: MetadataRoute.Sitemap = staticPages.map(
    ({ path, priority }) => ({
      url: path ? `${SITE_URL}/${path}` : SITE_URL,
      lastModified: CONTENT_UPDATED,
      priority,
    })
  );

  const treatmentUrls: MetadataRoute.Sitemap = treatments.map((treatment) => ({
    url: `${SITE_URL}/treatments/${treatment.slug}`,
    lastModified: CONTENT_UPDATED,
    priority: 0.85,
  }));

  return [...staticUrls, ...treatmentUrls];
}