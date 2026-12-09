import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { fetchBySlug, fetchCollection } from "@/lib/strapi";
import type { StrapiResult } from "@/types/strapi";
import type { JobItem } from "../types/careers.types";

export async function getJobs(): Promise<StrapiResult<JobItem[]>> {
  "use cache";
  cacheTag(CACHE_TAGS.careers);
  cacheLife("minutes");

  return fetchCollection<JobItem>("jobs", {
    query: {
      filters: {
        isOpen: { $eq: true },
      },
      sort: ["createdAt:desc"],
      pagination: { page: 1, pageSize: 50 },
    },
  });
}

export async function getJobBySlug(slug: string): Promise<StrapiResult<JobItem>> {
  "use cache";
  cacheTag(CACHE_TAGS.careers);
  cacheLife("minutes");

  return fetchBySlug<JobItem>("jobs", slug, {
    query: {
      populate: {
        seo: {
          populate: {
            ogImage: true,
          },
        },
      },
    },
  });
}
