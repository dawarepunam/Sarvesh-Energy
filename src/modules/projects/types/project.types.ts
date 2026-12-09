import type { HighlightItem, SeoData, StrapiMedia } from "@/types/strapi";

export type ProjectType = "Solar" | "Wind" | "Hybrid" | "Energy Storage";
export type ProjectStatus = "Proposed" | "Under Development" | "In Progress" | "Operational";

export interface ProjectSpecification {
  id?: number;
  label: string;
  value: string;
  unit?: string | null;
}

export interface ProjectGalleryItem {
  id?: number;
  image: StrapiMedia;
  caption?: string | null;
  altText?: string | null;
}

export interface ProjectItem {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  projectType: ProjectType;
  location: string;
  stateRegion?: string | null;
  capacityLabel: string;
  projectStatus: ProjectStatus;
  summary: string;
  description?: string | null;
  heroImage?: StrapiMedia | null;
  gallery?: ProjectGalleryItem[] | null;
  specifications?: ProjectSpecification[] | null;
  highlights?: HighlightItem[] | null;
  featured?: boolean | null;
  latitude?: number | null;
  longitude?: number | null;
  seo?: SeoData | null;
}
