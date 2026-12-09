import type { Metadata } from "next";
import { StatePanel } from "@/components/ui/StatePanel";
import { buildMetadataFromSeo } from "@/lib/seo";
import {
  AboutCompany,
  CompanyHero,
  CompanyHighlights,
  CompanyOverview,
  CoreValues,
  Leadership,
  VisionMission,
  getCompanyPage,
} from "@/modules/company";

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getCompanyPage();
  return buildMetadataFromSeo(data?.seo, {
    title: "Company",
    description:
      "About Sarvesh Energy, corporate overview, vision & mission, core values, and executive leadership.",
    path: "/company",
  });
}

export default async function CompanyPage() {
  const { data, error } = await getCompanyPage();

  if (error) {
    return (
      <section className="mx-auto max-w-[1280px] px-5 py-24">
        <StatePanel
          variant="error"
          title="Unable to Load Company Information"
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
          title="Company Content Managed in Strapi"
          description="Publish the Company Single Type in Strapi Admin to display this page."
          actionLabel="Contact Us"
          actionHref="/contact"
        />
      </section>
    );
  }

  return (
    <>
      <CompanyHero hero={data.hero} />
      <AboutCompany
        title={data.aboutTitle}
        summary={data.aboutSummary}
        body={data.aboutBody}
        image={data.aboutImage}
      />
      <CompanyOverview data={data.overview} />
      <VisionMission data={data.visionMission} />
      <CoreValues
        eyebrow={data.coreValuesEyebrow}
        title={data.coreValuesTitle}
        values={data.coreValues}
      />
      <Leadership
        eyebrow={data.leadershipEyebrow}
        title={data.leadershipTitle}
        description={data.leadershipDescription}
        leaders={data.leaders}
      />
      <CompanyHighlights
        title={data.highlightsTitle}
        highlights={data.highlights}
        cta={data.cta}
      />
    </>
  );
}
