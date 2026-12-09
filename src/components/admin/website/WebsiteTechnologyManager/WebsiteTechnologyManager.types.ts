export interface TechnologyFormItem {
  documentId?: string;
  title: string;
  slug: string;
  category: string;
  deploymentStatus: "Evaluated" | "Planned" | "Under Deployment" | "Operational";
  summary: string;
  description?: string;
  displayOrder: number;
  featured: boolean;
  coverImage?: { id: number; url: string } | null;
  publicationState?: "published" | "draft";
}
