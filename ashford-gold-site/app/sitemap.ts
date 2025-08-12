import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.AG_SITE_URL || "http://localhost:3000";
  const routes = ["", "/proof", "/diagnostics", "/method", "/pathways", "/essays", "/about", "/invitation", "/concierge"]
    .map(p => ({
      url: `${base}${p || "/"}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: p === "" ? 1 : 0.7
    }));
  return routes;
}
