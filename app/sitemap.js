import { AI_TOOLS } from "@/data/aiTools";
import { SITE_LAST_MODIFIED, absoluteUrl } from "@/lib/seo";

export default function sitemap() {
  const staticRoutes = [
    {
      url: absoluteUrl("/"),
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: absoluteUrl("/about"),
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  const toolRoutes = AI_TOOLS.map((tool) => ({
    url: absoluteUrl(tool.path),
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: tool.slug === "ai-mock-interview" ? 0.9 : 0.8,
  }));

  return [...staticRoutes, ...toolRoutes];
}
