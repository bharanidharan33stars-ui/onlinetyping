import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { SITE_URL } from "@/src/lib/seo/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("days");

  const routes = [
    "",
    "/typing-test",
    "/typing-speed-test",
    "/wpm-test",
    "/typing-practice",
    "/english-typing-test",
    "/paragraph-typing-test",
    "/number-typing-test",
    "/typing-lessons",
    "/typing-games",
    "/dashboard",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
  ];

  const lastModified = new Date("2026-03-01T00:00:00.000Z");
  return routes.map((route) => ({
    url: new URL(route || "/", SITE_URL).toString(),
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.includes("typing-test") ? 0.9 : 0.7,
  }));
}
