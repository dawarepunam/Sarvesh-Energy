import type { Metadata } from "next";
import { StatePanel } from "@/components/ui/StatePanel";
import { buildMetadataFromSeo } from "@/lib/seo";
import {
  BusinessVerticalsShowcase,
  CompanyHighlights,
  CompanyOverview,
  DevelopmentProcessPreview,
  FeaturedProjects,
  FutureGrowthPreview,
  GenerationCapacity,
  HomeEnquiryCTA,
  HomeHero,
  LatestNewsPreview,
  LeadershipPreview,
  SustainabilityPreview,
  TechnologyShowcase,
  getHomePage,
} from "@/modules/home";
import { getNewsList } from "@/modules/news";

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getHomePage();
  return buildMetadataFromSeo(data?.seo, {
    title: "Sarvesh Energy — Renewable Energy Corporate Platform",
    description:
      "Sarvesh Energy develops utility-scale solar, wind, and clean energy infrastructure.",
    path: "/",
  });
}

export default async function HomePage() {
  const [{ data, error }, newsRes] = await Promise.all([
    getHomePage(),
    getNewsList(1, 2),
  ]);
  const latestNews = newsRes.data ?? [];

  if (error) {
    return (
      <section className="mx-auto max-w-[1280px] px-5 py-24">
        <StatePanel
          variant="error"
          title="Unable to Connect to Strapi Content API"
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
          title="Home Page Content Managed in Strapi"
          description="Publish the Home Page Single Type in Strapi Admin to display the corporate homepage sections."
          actionLabel="Explore Projects"
          actionHref="/projects"
        />
      </section>
    );
  }

  return (
    <>
      <HomeHero hero={data.hero} />
      <CompanyOverview data={data.companyOverview} />
      <CompanyHighlights
        eyebrow={data.highlightsEyebrow}
        title={data.highlightsTitle}
        items={data.companyHighlights}
      />
      <BusinessVerticalsShowcase
        showcase={data.verticalsShowcase}
        cards={data.verticalCards}
      />
      <GenerationCapacity
        eyebrow={data.capacitySectionEyebrow}
        title={data.capacitySectionTitle}
        description={data.capacitySectionDescription}
        stats={data.capacityStats}
      />
      <FeaturedProjects
        showcase={data.projectsShowcase}
        projects={data.featuredProjects}
      />
      <TechnologyShowcase
        showcase={data.technologyShowcase}
        technologies={data.featuredTechnologies}
      />
      <DevelopmentProcessPreview data={data.developmentProcessPreview} />
      <LeadershipPreview data={data.leadershipPreview} />
      <SustainabilityPreview data={data.sustainabilityPreview} />
      <FutureGrowthPreview data={data.futureGrowthPreview} />
      <LatestNewsPreview articles={latestNews} />
      <HomeEnquiryCTA data={data.enquiryCta} />
    </>
  );
}
