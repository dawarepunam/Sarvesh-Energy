import type { Metadata } from "next";
import { unwrapCollection } from "@/lib/api-response";
import { NewsHero, NewsListing, getNewsList } from "@/modules/news";

export const metadata: Metadata = {
  title: "News & Updates",
  description:
    "Latest announcements, project milestones, and sustainability updates from Sarvesh Energy.",
};

export default async function NewsPage() {
  const result = await getNewsList();
  const { items, isError, errorMessage } = unwrapCollection(result);

  return (
    <>
      <NewsHero />
      <NewsListing
        articles={items}
        isError={isError}
        errorMessage={errorMessage}
      />
    </>
  );
}
