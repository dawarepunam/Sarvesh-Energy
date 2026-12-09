import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { fetchBySlug, fetchCollection } from "@/lib/strapi";
import type { StrapiResult } from "@/types/strapi";
import type { NewsItem } from "../types/news.types";

export async function getNewsList(page = 1, pageSize = 24): Promise<StrapiResult<NewsItem[]>> {
  "use cache";
  cacheTag(CACHE_TAGS.news);
  cacheLife("minutes");

  return fetchCollection<NewsItem>("news-updates", {
    query: {
      sort: ["publishedDate:desc", "createdAt:desc"],
      pagination: { page, pageSize },
      populate: {
        coverImage: true,
      },
    },
  });
}

export async function getNewsBySlug(slug: string): Promise<StrapiResult<NewsItem>> {
  "use cache";
  cacheTag(CACHE_TAGS.news);
  cacheLife("minutes");

  return fetchBySlug<NewsItem>("news-updates", slug, {
    query: {
      populate: {
        coverImage: true,
        seo: {
          populate: {
            ogImage: true,
          },
        },
      },
    },
  });
}
