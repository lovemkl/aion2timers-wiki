import type { MetadataRoute } from "next";
import { getAllContentPaths } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aion2timers.wiki";
  const staticPaths = ["/", "/guide", "/timers", "/tools", "/reference"];
  const contentPaths = await getAllContentPaths("en");
  const dynamicPaths = contentPaths.map((item) => `/${[item.contentType, ...item.slug].join("/")}`);
  const enPaths = [...staticPaths, ...dynamicPaths];
  const fixedDate = new Date("2026-12-03T00:00:00Z");

  return [
    ...enPaths.map((path) => ({
      url: `${siteUrl}${path === "/" ? "/" : path}`,
      lastModified: fixedDate,
      changeFrequency: path === "/" ? ("daily" as const) : ("weekly" as const),
      priority: path === "/" ? 1 : 0.7,
    })),
    ...["es", "pt", "de"].map((loc) => ({
      url: `${siteUrl}/${loc}`,
      lastModified: fixedDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
