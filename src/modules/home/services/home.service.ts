import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { fetchSingleType } from "@/lib/strapi";
import type { StrapiResult } from "@/types/strapi";
import type { HomePageData } from "../types/home.types";

export async function getHomePage(): Promise<StrapiResult<HomePageData>> {
  "use cache";
  cacheTag(CACHE_TAGS.homePage);
  cacheLife("minutes");

  return fetchSingleType<HomePageData>("home-page", {
    query: {
      populate: {
        hero: {
          populate: {
            backgroundImage: true,
            backgroundVideo: true,
            primaryCta: true,
            secondaryCta: true,
            heroStats: true,
          },
        },
        companyOverview: {
          populate: {
            image: true,
            cta: true,
          },
        },
        companyHighlights: true,
        verticalsShowcase: {
          populate: {
            cta: true,
            image: true,
          },
        },
        verticalCards: true,
        capacityStats: true,
        projectsShowcase: {
          populate: {
            cta: true,
            image: true,
          },
        },
        featuredProjects: {
          populate: {
            heroImage: true,
          },
        },
        technologyShowcase: {
          populate: {
            cta: true,
            image: true,
          },
        },
        featuredTechnologies: {
          populate: {
            coverImage: true,
          },
        },
        developmentProcessPreview: {
          populate: {
            cta: true,
            image: true,
          },
        },
        leadershipPreview: {
          populate: {
            cta: true,
            image: true,
          },
        },
        sustainabilityPreview: {
          populate: {
            cta: true,
            image: true,
          },
        },
        futureGrowthPreview: {
          populate: {
            cta: true,
            image: true,
          },
        },
        enquiryCta: {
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
