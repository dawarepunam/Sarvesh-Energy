import type { Metadata } from "next";
import { StatePanel } from "@/components/ui/StatePanel";
import { buildMetadataFromSeo } from "@/lib/seo";
import {
  CapacitySection,
  SolarEnergySection,
  VerticalCTA,
  VerticalHero,
  VerticalHighlights,
  VerticalOverview,
  WindEnergySection,
  getBusinessVerticals,
} from "@/modules/business-verticals";

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getBusinessVerticals();
  return buildMetadataFromSeo(data?.seo, {
    title: "Business Verticals",
    description:
      "Sarvesh Energy business verticals across Wind Energy, Solar Energy, and Generation Capacity.",
    path: "/business-verticals",
  });
}

export default async function BusinessVerticalsPage() {
  const { data, error } = await getBusinessVerticals();

  if (error) {
    return (
      <section className="mx-auto max-w-[1280px] px-5 py-24">
        <StatePanel
          variant="error"
          title="Unable to Load Business Verticals"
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
          title="Business Verticals Managed in Strapi"
          description="Publish the Business Verticals Single Type in Strapi Admin to display Wind, Solar, and Generation Capacity details."
          actionLabel="Enquire Now"
          actionHref="/contact"
        />
      </section>
    );
  }

  return (
    <>
      <VerticalHero hero={data.hero} />
      <VerticalOverview data={data.overview} />
      <WindEnergySection section={data.windEnergy} />
      <SolarEnergySection section={data.solarEnergy} />
      <CapacitySection section={data.generationCapacity} metrics={data.capacityMetrics} />
      <VerticalHighlights title={data.highlightsTitle} items={data.highlights} />
      <VerticalCTA data={data.cta} />
    </>
  );
}
