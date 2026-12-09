import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StatePanel } from "@/components/ui/StatePanel";
import {
  CapacitySection,
  SolarEnergySection,
  VerticalCTA,
  VerticalHero,
  VerticalHighlights,
  WindEnergySection,
  getBusinessVerticals,
} from "@/modules/business-verticals";

const VALID_SLUGS = new Set(["wind-energy", "solar-energy", "generation-capacity"]);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await getBusinessVerticals();
  const map = {
    "wind-energy": data?.windEnergy,
    "solar-energy": data?.solarEnergy,
    "generation-capacity": data?.generationCapacity,
  } as const;
  const section = map[slug as keyof typeof map];

  return {
    title: section?.title || "Business Vertical",
    description: section?.summary || "Sarvesh Energy business vertical details.",
  };
}

async function VerticalDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!VALID_SLUGS.has(slug)) {
    notFound();
  }

  const { data, error } = await getBusinessVerticals();

  if (error) {
    return (
      <section className="mx-auto max-w-[1280px] px-5 py-24">
        <StatePanel
          variant="error"
          title="Unable to Load Vertical Details"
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
          title="Vertical Content Managed in Strapi"
          description="Publish the Business Verticals Single Type in Strapi Admin to view this vertical."
        />
      </section>
    );
  }

  const sectionTitleMap: Record<string, string> = {
    "wind-energy": data.windEnergy?.title || "Wind Energy",
    "solar-energy": data.solarEnergy?.title || "Solar Energy",
    "generation-capacity": data.generationCapacity?.title || "Generation Capacity",
  };

  return (
    <>
      <VerticalHero
        hero={{
          ...data.hero,
          heading: sectionTitleMap[slug],
          subheading:
            (slug === "wind-energy"
              ? data.windEnergy?.summary
              : slug === "solar-energy"
                ? data.solarEnergy?.summary
                : data.generationCapacity?.summary) || data.hero.subheading,
        }}
        activeSlug={slug}
        breadcrumbs={[
          { label: "Business Verticals", href: "/business-verticals" },
          { label: sectionTitleMap[slug] },
        ]}
      />

      {slug === "wind-energy" ? <WindEnergySection section={data.windEnergy} /> : null}
      {slug === "solar-energy" ? <SolarEnergySection section={data.solarEnergy} /> : null}
      {slug === "generation-capacity" ? (
        <CapacitySection
          section={data.generationCapacity}
          metrics={data.capacityMetrics}
        />
      ) : null}

      <VerticalHighlights title={data.highlightsTitle} items={data.highlights} />
      <VerticalCTA data={data.cta} />
    </>
  );
}

export default function BusinessVerticalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1280px] px-5 py-24" />}>
      <VerticalDetailContent params={params} />
    </Suspense>
  );
}
