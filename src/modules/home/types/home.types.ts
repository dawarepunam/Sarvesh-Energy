import type {
  CallToActionData,
  HeroSectionData,
  HighlightItem,
  OverviewSectionData,
  SeoData,
  ShowcaseSectionData,
  StatItem,
} from "@/types/strapi";
import type { ProjectItem } from "@/modules/projects/types/project.types";
import type { TechnologyItem } from "@/modules/technology/types/technology.types";

export interface BusinessHighlightItem {
  id?: number;
  title: string;
  metric?: string | null;
  description?: string | null;
  iconName?: string | null;
}

export interface HomePageData {
  id: number;
  documentId: string;
  hero: HeroSectionData;
  companyOverview?: OverviewSectionData | null;
  highlightsEyebrow?: string | null;
  highlightsTitle?: string | null;
  companyHighlights?: HighlightItem[] | null;
  verticalsShowcase?: ShowcaseSectionData | null;
  verticalCards?: BusinessHighlightItem[] | null;
  capacitySectionEyebrow?: string | null;
  capacitySectionTitle?: string | null;
  capacitySectionDescription?: string | null;
  capacityStats?: StatItem[] | null;
  projectsShowcase?: ShowcaseSectionData | null;
  featuredProjects?: ProjectItem[] | null;
  technologyShowcase?: ShowcaseSectionData | null;
  featuredTechnologies?: TechnologyItem[] | null;
  developmentProcessPreview?: ShowcaseSectionData | null;
  leadershipPreview?: ShowcaseSectionData | null;
  sustainabilityPreview?: ShowcaseSectionData | null;
  futureGrowthPreview?: ShowcaseSectionData | null;
  enquiryCta?: CallToActionData | null;
  seo?: SeoData | null;
}
