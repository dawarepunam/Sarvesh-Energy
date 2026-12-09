import type {
  ButtonLink,
  CallToActionData,
  HeroSectionData,
  OverviewSectionData,
  SeoData,
  StatItem,
  StrapiMedia,
} from "@/types/strapi";

export interface BusinessHighlight {
  id?: number;
  title: string;
  metric?: string | null;
  description?: string | null;
  iconName?: string | null;
}

export interface BusinessSectionData {
  id?: number;
  slug: string;
  eyebrow?: string | null;
  title: string;
  summary: string;
  description?: string | null;
  capacityLabel?: string | null;
  capacityStatus?: "Proposed" | "Under Development" | "In Progress" | "Operational" | null;
  image?: StrapiMedia | null;
  highlights?: BusinessHighlight[] | null;
  cta?: ButtonLink | null;
}

export interface BusinessVerticalsPageData {
  id: number;
  documentId: string;
  hero: HeroSectionData;
  overview?: OverviewSectionData | null;
  windEnergy?: BusinessSectionData | null;
  solarEnergy?: BusinessSectionData | null;
  generationCapacity?: BusinessSectionData | null;
  capacityMetrics?: StatItem[] | null;
  highlightsTitle?: string | null;
  highlights?: BusinessHighlight[] | null;
  cta?: CallToActionData | null;
  seo?: SeoData | null;
}
