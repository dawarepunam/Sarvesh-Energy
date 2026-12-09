import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { unwrapCollection } from "@/lib/api-response";
import { buildMetadataFromSeo } from "@/lib/seo";
import { StatePanel } from "@/components/ui/StatePanel";
import {
  NewsDetails,
  NewsHero,
  RelatedNews,
  getNewsBySlug,
  getNewsList,
} from "@/modules/news";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await getNewsBySlug(slug);
  return buildMetadataFromSeo(data?.seo, {
    title: data?.title || "News Update",
    description: data?.summary || "Sarvesh Energy news and corporate announcements.",
    path: `/news/${slug}`,
  });
}

async function NewsDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [{ data: article, error }, listResult] = await Promise.all([
    getNewsBySlug(slug),
    getNewsList(1, 6),
  ]);

  if (error) {
    return (
      <section className="mx-auto max-w-[1280px] px-5 py-24">
        <StatePanel
          variant="error"
          title="Unable to Load Article"
          description={error.message}
        />
      </section>
    );
  }

  if (!article) {
    notFound();
  }

  const { items } = unwrapCollection(listResult);
  const related = items
    .filter((item) => item.documentId !== article.documentId)
    .slice(0, 3);

  return (
    <>
      <NewsHero
        title={article.title}
        subtitle={article.category}
        breadcrumbs={[
          { label: "News & Updates", href: "/news" },
          { label: article.title },
        ]}
      />
      <NewsDetails article={article} />
      <RelatedNews articles={related} />
    </>
  );
}

export default function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1280px] px-5 py-24" />}>
      <NewsDetailContent params={params} />
    </Suspense>
  );
}
