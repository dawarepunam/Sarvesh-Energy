import type {
  CallToActionData,
  HeroSectionData,
  HighlightItem,
  OverviewSectionData,
  SeoData,
  StrapiMedia,
} from "@/types/strapi";

export interface SustainabilityInitiativeItem {
  id?: number;
  title: string;
  category?: string | null;
  summary: string;
  impactNote?: string | null;
  verificationStatus?:
    | "Verified Practice"
    | "In Implementation"
    | "Committed Standard"
    | null;
  image?: StrapiMedia | null;
}

export interface SustainabilityPageData {
  id: number;
  documentId: string;
  hero: HeroSectionData;
  overview?: OverviewSectionData | null;
  initiativesEyebrow?: string | null;
  initiativesTitle?: string | null;
  environmentalInitiatives?: SustainabilityInitiativeItem[] | null;
  responsibleDevelopmentTitle?: string | null;
  responsibleDevelopmentSummary?: string | null;
  responsibleDevelopmentBody?: string | null;
  responsibleDevelopmentImage?: StrapiMedia | null;
  highlightsTitle?: string | null;
  highlights?: HighlightItem[] | null;
  cta?: CallToActionData | null;
  seo?: SeoData | null;
}
