import type { MetadataRoute } from "next";

const siteUrl = "https://cortexhq.net";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/dashboard", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/products/cortex-bot", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/products/quranbot", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/team", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/support", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/rules", priority: 0.5, changeFrequency: "yearly" as const },
  ];
  return pages.map((page) => ({
    url: new URL(page.path, siteUrl).toString(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
