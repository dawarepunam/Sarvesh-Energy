import type { StrapiMedia } from "@/types/strapi";
import { getStrapiBaseUrl } from "@/lib/strapi";

export type PreferredMediaSize = "original" | "large" | "medium" | "small" | "thumbnail";

export function resolveStrapiMediaUrl(
  media?: StrapiMedia | null,
  preferredSize: PreferredMediaSize = "large"
): string | null {
  if (!media?.url) return null;

  const formatUrl =
    preferredSize !== "original" ? media.formats?.[preferredSize]?.url : undefined;
  const candidateUrl = formatUrl || media.url;

  if (/^https?:\/\//i.test(candidateUrl)) {
    return candidateUrl;
  }

  if (candidateUrl.startsWith("/site-media/") || candidateUrl.startsWith("/images/")) {
    return candidateUrl;
  }

  const baseUrl = getStrapiBaseUrl();
  return `${baseUrl}${candidateUrl.startsWith("/") ? "" : "/"}${candidateUrl}`;
}

export function getStrapiMediaProps(
  media: StrapiMedia | null | undefined,
  fallbackAlt: string,
  preferredSize: PreferredMediaSize = "large"
): {
  src: string | null;
  alt: string;
  width: number;
  height: number;
} {
  const src = resolveStrapiMediaUrl(media, preferredSize);
  const chosenFormat =
    preferredSize !== "original" ? media?.formats?.[preferredSize] : undefined;

  return {
    src,
    alt: media?.alternativeText?.trim() || fallbackAlt,
    width: chosenFormat?.width || media?.width || 1600,
    height: chosenFormat?.height || media?.height || 900,
  };
}
