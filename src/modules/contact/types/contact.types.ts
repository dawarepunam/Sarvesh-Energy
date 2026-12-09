import type { HeroSectionData, SeoData } from "@/types/strapi";

export interface ContactDetailItem {
  id?: number;
  title: string;
  value: string;
  secondaryValue?: string | null;
  channelType: "office" | "email" | "phone" | "hours";
  href?: string | null;
}

export interface ContactPageData {
  id: number;
  documentId: string;
  hero: HeroSectionData;
  infoTitle: string;
  infoDescription?: string | null;
  contactDetails?: ContactDetailItem[] | null;
  formTitle: string;
  formDescription?: string | null;
  enquiryCategories?: string[] | null;
  successTitle?: string | null;
  successMessage?: string | null;
  seo?: SeoData | null;
}

export interface EnquirySubmissionResponse {
  data?: {
    documentId: string;
    createdAt: string;
    message: string;
  };
  error?: {
    message?: string;
    details?: {
      fieldErrors?: Record<string, string>;
    };
  };
}
