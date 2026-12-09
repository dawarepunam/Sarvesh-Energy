import type { ButtonLink, SeoData, SocialLink, StrapiMedia } from "@/types/strapi";

export interface NavigationItem {
  id?: number;
  label: string;
  href: string;
  openInNewTab?: boolean | null;
  subItems?: ButtonLink[] | null;
}

export interface FooterColumn {
  id?: number;
  title: string;
  links?: ButtonLink[] | null;
}

export interface GlobalContactDetail {
  id?: number;
  label: string;
  value: string;
  type: "email" | "phone" | "address" | "hours";
  href?: string | null;
}

export interface GlobalSettingsData {
  id: number;
  documentId: string;
  siteName: string;
  tagline?: string | null;
  logo?: StrapiMedia | null;
  logoLight?: StrapiMedia | null;
  navigationItems?: NavigationItem[] | null;
  primaryCta?: ButtonLink | null;
  footerDescription?: string | null;
  footerColumns?: FooterColumn[] | null;
  contactDetails?: GlobalContactDetail[] | null;
  socialLinks?: SocialLink[] | null;
  copyrightText: string;
  defaultSeo?: SeoData | null;
}
