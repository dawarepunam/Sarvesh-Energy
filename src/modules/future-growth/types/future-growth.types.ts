import type {
  CallToActionData,
  HeroSectionData,
  HighlightItem,
  OverviewSectionData,
  SeoData,
  StrapiMedia,
} from "@/types/strapi";

export type GrowthPlanStatus =
  | "Proposed"
  | "Under Evaluation"
  | "Approved"
  | "In Progress";

export interface GrowthPlanItem {
  id?: number;
  title: string;
  horizon?: string | null;
  targetCapacity?: string | null;
  planStatus: GrowthPlanStatus;
  summary: string;
  region?: string | null;
  image?: StrapiMedia | null;
}

export interface FutureGrowthPageData {
  id: number;
  documentId: string;
  hero: HeroSectionData;
  overview?: OverviewSectionData | null;
  plansEyebrow?: string | null;
  plansTitle?: string | null;
  expansionPlans?: GrowthPlanItem[] | null;
  opportunitiesTitle?: string | null;
  opportunitiesSummary?: string | null;
  opportunitiesBody?: string | null;
  opportunitiesImage?: StrapiMedia | null;
  highlightsTitle?: string | null;
  highlights?: HighlightItem[] | null;
  cta?: CallToActionData | null;
  seo?: SeoData | null;
}
