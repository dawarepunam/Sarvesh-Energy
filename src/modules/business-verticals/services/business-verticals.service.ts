import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { fetchSingleType } from "@/lib/strapi";
import type { StrapiResult } from "@/types/strapi";
import type { BusinessVerticalsPageData } from "../types/business.types";

const BUSINESS_SECTION_POPULATE = {
  image: true,
  highlights: true,
  cta: true,
};

export async function getBusinessVerticals(): Promise<
  StrapiResult<BusinessVerticalsPageData>
> {
  "use cache";
  cacheTag(CACHE_TAGS.businessVerticals);
  cacheLife("minutes");

  return fetchSingleType<BusinessVerticalsPageData>("business-vertical", {
    query: {
      populate: {
        hero: {
          populate: {
            backgroundImage: true,
            primaryCta: true,
            secondaryCta: true,
            heroStats: true,
          },
        },
        overview: {
          populate: {
            image: true,
            cta: true,
          },
        },
        windEnergy: { populate: BUSINESS_SECTION_POPULATE },
        solarEnergy: { populate: BUSINESS_SECTION_POPULATE },
        generationCapacity: { populate: BUSINESS_SECTION_POPULATE },
        capacityMetrics: true,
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
