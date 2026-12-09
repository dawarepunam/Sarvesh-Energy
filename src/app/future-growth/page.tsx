import type { Metadata } from "next";
import { StatePanel } from "@/components/ui/StatePanel";
import { buildMetadataFromSeo } from "@/lib/seo";
import {
  ExpansionPlans,
  FutureGrowthCTA,
  FutureGrowthHero,
  FutureOpportunities,
  GrowthHighlights,
  GrowthOverview,
  getFutureGrowth,
} from "@/modules/future-growth";

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getFutureGrowth();
  return buildMetadataFromSeo(data?.seo, {
    title: "Future Growth",
    description:
      "Proposed expansion plans, pipeline opportunities, and long-term clean energy growth roadmap at Sarvesh Energy.",
    path: "/future-growth",
  });
}

export default async function FutureGrowthPage() {
  const { data, error } = await getFutureGrowth();

  if (error) {
    return (
      <section className="mx-auto max-w-[1280px] px-5 py-24">
        <StatePanel
          variant="error"
          title="Unable to Load Future Growth Roadmap"
          description={error.message}
        />
      </section>
    );
  }

  if (!data) {
    return (
      <section className="mx-auto max-w-[1280px] px-5 py-24">
        <StatePanel
          variant="empty"
          title="Future Growth Content Managed in Strapi"
          description="Publish the Future Growth Single Type in Strapi Admin to view expansion plans."
        />
      </section>
    );
  }

  return (
    <>
      <FutureGrowthHero hero={data.hero} />
      <GrowthOverview data={data.overview} />
      <ExpansionPlans
        eyebrow={data.plansEyebrow}
        title={data.plansTitle}
        plans={data.expansionPlans}
      />
      <FutureOpportunities
        title={data.opportunitiesTitle}
        summary={data.opportunitiesSummary}
        body={data.opportunitiesBody}
        image={data.opportunitiesImage}
      />
      <GrowthHighlights
        title={data.highlightsTitle}
        highlights={data.highlights}
      />
      <FutureGrowthCTA data={data.cta} />
    </>
  );
}
