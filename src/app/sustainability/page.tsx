import type { Metadata } from "next";
import { StatePanel } from "@/components/ui/StatePanel";
import { buildMetadataFromSeo } from "@/lib/seo";
import {
  EnvironmentalInitiatives,
  ResponsibleDevelopment,
  SustainabilityCTA,
  SustainabilityHero,
  SustainabilityHighlights,
  SustainabilityOverview,
  getSustainability,
} from "@/modules/sustainability";

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getSustainability();
  return buildMetadataFromSeo(data?.seo, {
    title: "Sustainability",
    description:
      "Verified sustainability initiatives and responsible renewable energy development practices at Sarvesh Energy.",
    path: "/sustainability",
  });
}

export default async function SustainabilityPage() {
  const { data, error } = await getSustainability();

  if (error) {
    return (
      <section className="mx-auto max-w-[1280px] px-5 py-24">
        <StatePanel
          variant="error"
          title="Unable to Load Sustainability Information"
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
          title="Sustainability Content Managed in Strapi"
          description="Publish the Sustainability Single Type in Strapi Admin to display environmental initiatives."
        />
      </section>
    );
  }

  return (
    <>
      <SustainabilityHero hero={data.hero} />
      <SustainabilityOverview data={data.overview} />
      <EnvironmentalInitiatives
        eyebrow={data.initiativesEyebrow}
        title={data.initiativesTitle}
        items={data.environmentalInitiatives}
      />
      <ResponsibleDevelopment
        title={data.responsibleDevelopmentTitle}
        summary={data.responsibleDevelopmentSummary}
        body={data.responsibleDevelopmentBody}
        image={data.responsibleDevelopmentImage}
      />
      <SustainabilityHighlights
        title={data.highlightsTitle}
        highlights={data.highlights}
      />
      <SustainabilityCTA data={data.cta} />
    </>
  );
}
