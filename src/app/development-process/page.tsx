import type { Metadata } from "next";
import { StatePanel } from "@/components/ui/StatePanel";
import { buildMetadataFromSeo } from "@/lib/seo";
import {
  ProcessCTA,
  ProcessHero,
  ProcessTimeline,
  getDevelopmentProcess,
} from "@/modules/development-process";

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getDevelopmentProcess();
  return buildMetadataFromSeo(data?.seo, {
    title: "Development Process",
    description:
      "Sarvesh Energy's structured five-stage renewable energy project development lifecycle.",
    path: "/development-process",
  });
}

export default async function DevelopmentProcessPage() {
  const { data, error } = await getDevelopmentProcess();

  if (error) {
    return (
      <section className="mx-auto max-w-[1280px] px-5 py-24">
        <StatePanel
          variant="error"
          title="Unable to Load Development Process"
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
          title="Development Process Managed in Strapi"
          description="Publish the Development Process Single Type in Strapi Admin to view the five lifecycle stages."
        />
      </section>
    );
  }

  return (
    <>
      <ProcessHero hero={data.hero} overview={data.overview} />
      <ProcessTimeline
        eyebrow={data.stagesEyebrow}
        title={data.stagesTitle}
        stages={data.stages}
      />
      <ProcessCTA data={data.cta} />
    </>
  );
}
