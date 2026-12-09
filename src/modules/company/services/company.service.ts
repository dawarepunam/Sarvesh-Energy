import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { fetchSingleType } from "@/lib/strapi";
import type { StrapiResult } from "@/types/strapi";
import type { CompanyPageData } from "../types/company.types";

export async function getCompanyPage(): Promise<StrapiResult<CompanyPageData>> {
  "use cache";
  cacheTag(CACHE_TAGS.company);
  cacheLife("minutes");

  return fetchSingleType<CompanyPageData>("company", {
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
        aboutImage: true,
        overview: {
          populate: {
            image: true,
            cta: true,
          },
        },
        visionMission: {
          populate: {
            supportingImage: true,
          },
        },
        coreValues: true,
        leaders: {
          populate: {
            photo: true,
          },
        },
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
