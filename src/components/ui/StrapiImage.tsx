import Image from "next/image";
import type { StrapiMedia } from "@/types/strapi";
import { getStrapiMediaProps, type PreferredMediaSize } from "@/lib/strapi-media";

interface StrapiImageProps {
  media?: StrapiMedia | null;
  fallbackAlt: string;
  preferredSize?: PreferredMediaSize;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

export function StrapiImage({
  media,
  fallbackAlt,
  preferredSize = "large",
  fill = false,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className,
}: StrapiImageProps) {
  const { src, alt, width, height } = getStrapiMediaProps(media, fallbackAlt, preferredSize);

  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-[linear-gradient(135deg,#e9e5dc_0%,#dcd6c8_100%)] ${
          fill ? "h-full w-full" : "aspect-[16/10] w-full"
        } ${className ?? ""}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 800 500"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full opacity-45"
        >
          <g stroke="#0c291e" strokeOpacity="0.16" strokeWidth="1" fill="none">
            <path d="M0 360 L800 220" />
            <path d="M0 420 L800 280" />
            <circle cx="620" cy="140" r="88" stroke="#8bc34a" strokeOpacity="0.4" />
            <circle cx="620" cy="140" r="142" strokeOpacity="0.12" />
          </g>
        </svg>
      </div>
    );
  }

  const isLocalAsset = src.startsWith("/site-media/") || src.startsWith("/images/");

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        unoptimized={isLocalAsset}
        className={className}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes={sizes}
      unoptimized={isLocalAsset}
      className={className}
    />
  );
}
