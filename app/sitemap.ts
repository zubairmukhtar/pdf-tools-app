import type { MetadataRoute } from "next";
import { siteUrl } from "./lib/site";
import { getToolPath, tools } from "./lib/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...tools.map((tool) => ({
      url: `${siteUrl}${getToolPath(tool.slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
