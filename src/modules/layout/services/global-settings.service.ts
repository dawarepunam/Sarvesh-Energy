import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { fetchSingleType } from "@/lib/strapi";
import type { StrapiResult } from "@/types/strapi";
import type { GlobalSettingsData } from "../types/layout.types";

export async function getGlobalSettings(): Promise<StrapiResult<GlobalSettingsData>> {
  "use cache";
  cacheTag(CACHE_TAGS.globalSettings);
  cacheLife("minutes");

  return fetchSingleType<GlobalSettingsData>("global-setting", {
    query: {
      populate: {
        logo: true,
        logoLight: true,
        navigationItems: {
          populate: {
            subItems: true,
          },
        },
        primaryCta: true,
        footerColumns: {
          populate: {
            links: true,
          },
        },
        contactDetails: true,
        socialLinks: true,
        defaultSeo: {
          populate: {
            ogImage: true,
          },
        },
      },
    },
  });
}
