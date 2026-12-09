import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { fetchSingleType } from "@/lib/strapi";
import type { StrapiResult } from "@/types/strapi";
import type { SustainabilityPageData } from "../types/sustainability.types";

export async function getSustainability(): Promise<
  StrapiResult<SustainabilityPageData>
> {
  "use cache";
  cacheTag(CACHE_TAGS.sustainability);
  cacheLife("minutes");

  return fetchSingleType<SustainabilityPageData>("sustainability", {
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
        environmentalInitiatives: {
          populate: {
            image: true,
          },
        },
        responsibleDevelopmentImage: true,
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
