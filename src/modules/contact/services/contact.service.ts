import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { fetchSingleType } from "@/lib/strapi";
import type { StrapiResult } from "@/types/strapi";
import type { ContactPageData } from "../types/contact.types";

export async function getContactPage(): Promise<StrapiResult<ContactPageData>> {
  "use cache";
  cacheTag(CACHE_TAGS.contact);
  cacheLife("minutes");

  return fetchSingleType<ContactPageData>("contact", {
    query: {
      populate: {
        hero: {
          populate: {
            backgroundImage: true,
          },
        },
        contactDetails: true,
        seo: {
          populate: {
            ogImage: true,
          },
        },
      },
    },
  });
}
