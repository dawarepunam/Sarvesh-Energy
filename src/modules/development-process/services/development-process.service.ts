import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { fetchSingleType } from "@/lib/strapi";
import type { StrapiResult } from "@/types/strapi";
import type { DevelopmentProcessPageData } from "../types/process.types";

export async function getDevelopmentProcess(): Promise<
  StrapiResult<DevelopmentProcessPageData>
> {
  "use cache";
  cacheTag(CACHE_TAGS.developmentProcess);
  cacheLife("minutes");

  return fetchSingleType<DevelopmentProcessPageData>("development-process", {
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
        stages: {
          populate: {
            image: true,
          },
        },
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
