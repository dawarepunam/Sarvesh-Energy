import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { fetchBySlug, fetchCollection } from "@/lib/strapi";
import type { StrapiResult } from "@/types/strapi";
import type { TechnologyItem } from "../types/technology.types";

export async function getTechnologies(): Promise<StrapiResult<TechnologyItem[]>> {
  "use cache";
  cacheTag(CACHE_TAGS.technology);
  cacheLife("minutes");

  return fetchCollection<TechnologyItem>("technologies", {
    query: {
      sort: ["displayOrder:asc", "createdAt:desc"],
      pagination: { page: 1, pageSize: 50 },
      populate: {
        coverImage: true,
      },
    },
  });
}

export async function getTechnologyBySlug(
  slug: string
): Promise<StrapiResult<TechnologyItem>> {
  "use cache";
  cacheTag(CACHE_TAGS.technology);
  cacheLife("minutes");

  return fetchBySlug<TechnologyItem>("technologies", slug, {
    query: {
      populate: {
        coverImage: true,
        gallery: true,
        features: true,
        benefits: true,
        seo: {
          populate: {
            ogImage: true,
          },
        },
      },
    },
  });
}
