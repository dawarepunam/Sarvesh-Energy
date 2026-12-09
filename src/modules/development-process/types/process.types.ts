import type {
  CallToActionData,
  HeroSectionData,
  OverviewSectionData,
  SeoData,
  StrapiMedia,
} from "@/types/strapi";

export interface DevelopmentStageItem {
  id?: number;
  stageNumber: number;
  slug: string;
  title: string;
  subtitle?: string | null;
  summary: string;
  details?: string | null;
  deliverables?: string | null;
  durationNote?: string | null;
  image?: StrapiMedia | null;
}

export interface DevelopmentProcessPageData {
  id: number;
  documentId: string;
  hero: HeroSectionData;
  overview?: OverviewSectionData | null;
  stagesEyebrow?: string | null;
  stagesTitle?: string | null;
  stages?: DevelopmentStageItem[] | null;
  cta?: CallToActionData | null;
  seo?: SeoData | null;
}
