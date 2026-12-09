import type {
  CallToActionData,
  HeroSectionData,
  HighlightItem,
  OverviewSectionData,
  SeoData,
  StrapiMedia,
} from "@/types/strapi";

export interface VisionMissionData {
  id?: number;
  visionTitle: string;
  visionStatement: string;
  missionTitle: string;
  missionStatement: string;
  supportingImage?: StrapiMedia | null;
}

export interface CoreValueItem {
  id?: number;
  title: string;
  description: string;
  iconName?: string | null;
}

export interface LeaderItem {
  id?: number;
  fullName: string;
  designation: string;
  department?: string | null;
  shortBio?: string | null;
  fullBio?: string | null;
  credentials?: string | null;
  photo?: StrapiMedia | null;
  linkedinUrl?: string | null;
  displayOrder?: number | null;
}

export interface CompanyPageData {
  id: number;
  documentId: string;
  hero: HeroSectionData;
  aboutTitle: string;
  aboutSummary: string;
  aboutBody?: string | null;
  aboutImage?: StrapiMedia | null;
  overview?: OverviewSectionData | null;
  visionMission?: VisionMissionData | null;
  coreValuesEyebrow?: string | null;
  coreValuesTitle?: string | null;
  coreValues?: CoreValueItem[] | null;
  leadershipEyebrow?: string | null;
  leadershipTitle?: string | null;
  leadershipDescription?: string | null;
  leaders?: LeaderItem[] | null;
  highlightsTitle?: string | null;
  highlights?: HighlightItem[] | null;
  cta?: CallToActionData | null;
  seo?: SeoData | null;
}
