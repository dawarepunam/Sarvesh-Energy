import type { SeoData, StrapiMedia } from "@/types/strapi";

export type TechnologyDeploymentStatus =
  | "Evaluated"
  | "Planned"
  | "Under Deployment"
  | "Operational";

export interface TechnologyFeature {
  id?: number;
  title: string;
  description: string;
  metric?: string | null;
}

export interface TechnologyBenefit {
  id?: number;
  title: string;
  description: string;
  iconName?: string | null;
}

export interface TechnologyItem {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  category: string;
  deploymentStatus: TechnologyDeploymentStatus;
  summary: string;
  description?: string | null;
  coverImage?: StrapiMedia | null;
  gallery?: StrapiMedia[] | null;
  features?: TechnologyFeature[] | null;
  benefits?: TechnologyBenefit[] | null;
  featured?: boolean | null;
  displayOrder?: number | null;
  seo?: SeoData | null;
}
