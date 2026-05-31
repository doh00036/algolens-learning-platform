import type { MetadataRoute } from "next";
import { topics } from "@/data/site";
import { getAllLessons } from "@/lib/lessons";
import { siteConfig } from "@/lib/site-config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lessons = await getAllLessons();
  const staticRoutes = ["", "/topics", "/learning-paths", "/practice", "/about"];

  const staticEntries = staticRoutes.map((route) => ({
    url: `${siteConfig.siteUrl}${route || "/"}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : 0.7
  }));

  const topicEntries = topics.map((topic) => ({
    url: `${siteConfig.siteUrl}/topics/${topic.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75
  }));

  const lessonEntries = lessons.map((lesson) => ({
    url: `${siteConfig.siteUrl}/lessons/${lesson.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8
  }));

  return [...staticEntries, ...topicEntries, ...lessonEntries];
}
