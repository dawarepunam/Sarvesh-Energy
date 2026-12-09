import type { MetadataRoute } from "next";
import { unwrapCollection } from "@/lib/api-response";
import { getProjects } from "@/modules/projects";
import { getTechnologies } from "@/modules/technology";
import { getJobs } from "@/modules/careers";
import { getNewsList } from "@/modules/news";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
    /\/+$/,
    ""
  );

  const staticRoutes = [
    "",
    "/company",
    "/business-verticals",
    "/business-verticals/wind-energy",
    "/business-verticals/solar-energy",
    "/business-verticals/generation-capacity",
    "/projects",
    "/technology",
    "/development-process",
    "/sustainability",
    "/future-growth",
    "/contact",
    "/careers",
    "/news",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const [projectsRes, techRes, jobsRes, newsRes] = await Promise.all([
    getProjects({ pageSize: 100 }),
    getTechnologies(),
    getJobs(),
    getNewsList(1, 100),
  ]);

  const dynamicUrls = [
    ...unwrapCollection(projectsRes).items.map((p) => `/projects/${p.slug}`),
    ...unwrapCollection(techRes).items.map((t) => `/technology/${t.slug}`),
    ...unwrapCollection(jobsRes).items.map((j) => `/careers/${j.slug}`),
    ...unwrapCollection(newsRes).items.map((n) => `/news/${n.slug}`),
  ];

  return [...staticRoutes, ...dynamicUrls].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
