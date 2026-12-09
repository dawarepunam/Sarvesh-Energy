import type { Metadata } from "next";
import type { SeoData } from "@/types/strapi";
import { resolveStrapiMediaUrl } from "@/lib/strapi-media";

export function buildMetadataFromSeo(
  seo: SeoData | null | undefined,
  fallback: { title: string; description: string; path: string }
): Metadata {
  const title = seo?.metaTitle || fallback.title;
  const description = seo?.metaDescription || fallback.description;
  const ogImageUrl = resolveStrapiMediaUrl(seo?.ogImage, "large");
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
    /\/+$/,
    ""
  );
  const canonical = seo?.canonicalUrl || `${siteUrl}${fallback.path}`;

  return {
    title,
    description,
    keywords: seo?.keywords || undefined,
    alternates: {
      canonical,
    },
    robots: seo?.noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: seo?.ogTitle || title,
      description: seo?.ogDescription || description,
      url: canonical,
      type: "website",
      images: ogImageUrl ? [{ url: ogImageUrl }] : undefined,
    },
  };
}
