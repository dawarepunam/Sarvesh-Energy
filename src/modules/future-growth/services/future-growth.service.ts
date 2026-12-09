import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { fetchSingleType } from "@/lib/strapi";
import type { StrapiResult } from "@/types/strapi";
import type { FutureGrowthPageData } from "../types/future-growth.types";

export async function getFutureGrowth(): Promise<StrapiResult<FutureGrowthPageData>> {
  "use cache";
  cacheTag(CACHE_TAGS.futureGrowth);
  cacheLife("minutes");

  return fetchSingleType<FutureGrowthPageData>("future-growth", {
    query: {
      populate: {
        hero: {
          populate: {
            backgroundImage: true,
            primaryCta: true,
            secondaryCta: true,
          },
        },
        overview: {
          populate: {
            image: true,
            cta: true,
          },
        },
        expansionPlans: {
          populate: {
            image: true,
          },
        },
        opportunitiesImage: true,
        highlights: true,
        cta: {
          populate: {
            primaryButton: true,
            secondaryButton: true,
            backgroundImage: true,
          },
        },
        seo: {
          populate: {
            ogImage: true,
          },
        },
      },
    },
  });
}
