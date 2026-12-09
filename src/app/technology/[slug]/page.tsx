import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StatePanel } from "@/components/ui/StatePanel";
import { buildMetadataFromSeo } from "@/lib/seo";
import {
  TechnologyBenefits,
  TechnologyCTA,
  TechnologyDetails,
  TechnologyHero,
  getTechnologyBySlug,
} from "@/modules/technology";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await getTechnologyBySlug(slug);
  return buildMetadataFromSeo(data?.seo, {
    title: data?.title || "Technology Details",
    description: data?.summary || "Sarvesh Energy clean energy technology overview.",
    path: `/technology/${slug}`,
  });
}

async function TechnologyDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { data: tech, error } = await getTechnologyBySlug(slug);

  if (error) {
    return (
      <section className="mx-auto max-w-[1280px] px-5 py-24">
        <StatePanel
          variant="error"
          title="Unable to Load Technology"
          description={error.message}
        />
      </section>
    );
  }

  if (!tech) {
    notFound();
  }

  return (
    <>
      <TechnologyHero
        title={tech.title}
        subtitle={tech.summary}
        breadcrumbs={[
          { label: "Technology", href: "/technology" },
          { label: tech.title },
        ]}
      />
      <TechnologyDetails item={tech} />
      <TechnologyBenefits benefits={tech.benefits} />
      <TechnologyCTA title={tech.title} />
    </>
  );
}

export default function TechnologyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1280px] px-5 py-24" />}>
      <TechnologyDetailContent params={params} />
    </Suspense>
  );
}
