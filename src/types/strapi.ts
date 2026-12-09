export interface StrapiMediaFormat {
  url: string;
  width: number;
  height: number;
  mime: string;
  size: number;
}

export interface StrapiMedia {
  id: number;
  documentId?: string;
  url: string;
  alternativeText?: string | null;
  caption?: string | null;
  width?: number | null;
  height?: number | null;
  mime?: string | null;
  formats?: {
    thumbnail?: StrapiMediaFormat;
    small?: StrapiMediaFormat;
    medium?: StrapiMediaFormat;
    large?: StrapiMediaFormat;
  } | null;
}

export interface StrapiPagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface StrapiMeta {
  pagination?: StrapiPagination;
}

export interface StrapiSingleResponse<T> {
  data: T | null;
  meta?: Record<string, unknown>;
}

export interface StrapiCollectionResponse<T> {
  data: T[];
  meta?: StrapiMeta;
}

export interface StrapiErrorDetail {
  status: number;
  name: string;
  message: string;
  details?: Record<string, unknown>;
}

export interface StrapiResult<T> {
  data: T | null;
  meta?: StrapiMeta;
  error: StrapiErrorDetail | null;
}

export interface SeoData {
  id?: number;
  metaTitle: string;
  metaDescription: string;
  keywords?: string | null;
  canonicalUrl?: string | null;
  ogTitle?: string | null;
  ogDescription?: string | null;
  ogImage?: StrapiMedia | null;
  noIndex?: boolean | null;
}

export interface ButtonLink {
  id?: number;
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "outline" | "ghost" | null;
  openInNewTab?: boolean | null;
  description?: string | null;
}

export interface CallToActionData {
  id?: number;
  eyebrow?: string | null;
  title: string;
  description?: string | null;
  primaryButton?: ButtonLink | null;
  secondaryButton?: ButtonLink | null;
  backgroundImage?: StrapiMedia | null;
}

export interface StatItem {
  id?: number;
  value: string;
  unit?: string | null;
  label: string;
  caption?: string | null;
  verificationNote?: string | null;
}

export interface SocialLink {
  id?: number;
  platform: "linkedin" | "x" | "youtube" | "instagram" | "facebook";
  label: string;
  url: string;
}

export interface HighlightItem {
  id?: number;
  title: string;
  metric?: string | null;
  description: string;
  iconName?: string | null;
}

export interface HeroSectionData {
  id?: number;
  eyebrow?: string | null;
  heading: string;
  subheading: string;
  backgroundImage?: StrapiMedia | null;
  backgroundVideo?: StrapiMedia | null;
  primaryCta?: ButtonLink | null;
  secondaryCta?: ButtonLink | null;
  heroStats?: StatItem[] | null;
}

export interface OverviewSectionData {
  id?: number;
  eyebrow?: string | null;
  title: string;
  summary: string;
  body?: string | null;
  image?: StrapiMedia | null;
  cta?: ButtonLink | null;
}

export interface ShowcaseSectionData {
  id?: number;
  eyebrow?: string | null;
  title: string;
  description?: string | null;
  cta?: ButtonLink | null;
  image?: StrapiMedia | null;
}
