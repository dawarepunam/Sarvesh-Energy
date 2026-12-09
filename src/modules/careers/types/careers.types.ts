import type { SeoData } from "@/types/strapi";

export type EmploymentType = "Full-Time" | "Part-Time" | "Contract" | "Internship";

export interface JobItem {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  employmentType: EmploymentType;
  experienceLevel?: string | null;
  summary: string;
  description: string;
  responsibilities?: string | null;
  requirements?: string | null;
  applicationDeadline?: string | null;
  isOpen?: boolean | null;
  seo?: SeoData | null;
}

export interface JobApplicationResponse {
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
