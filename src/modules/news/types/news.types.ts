import type { SeoData, StrapiMedia } from "@/types/strapi";

export type NewsCategory =
  | "Company Update"
  | "Project Milestone"
  | "Sustainability"
  | "Industry Insight"
  | "Press Release";

export interface NewsItem {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  category: NewsCategory;
  publishedDate: string;
  authorName?: string | null;
  summary: string;
  content: string;
  coverImage?: StrapiMedia | null;
  featured?: boolean | null;
  seo?: SeoData | null;
}
