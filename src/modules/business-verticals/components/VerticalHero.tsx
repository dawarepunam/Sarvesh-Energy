import Link from "next/link";
import type { HeroSectionData } from "@/types/strapi";
import { Breadcrumbs, type BreadcrumbItem } from "@/modules/layout";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/BusinessVerticals.module.css";

export function VerticalHero({
  hero,
  breadcrumbs = [{ label: "Business Verticals" }],
  activeSlug,
}: {
  hero: HeroSectionData;
  breadcrumbs?: BreadcrumbItem[];
  activeSlug?: string;
}) {
  const tabs = [
    { label: "All Verticals", href: "/business-verticals", slug: "" },
    { label: "Wind Energy", href: "/business-verticals/wind-energy", slug: "wind-energy" },
    { label: "Solar Energy", href: "/business-verticals/solar-energy", slug: "solar-energy" },
    {
      label: "Generation Capacity",
      href: "/business-verticals/generation-capacity",
      slug: "generation-capacity",
    },
  ];

  return (
    <section className={styles.hero}>
      <div className="absolute inset-0 z-0">
        <StrapiImage
          media={hero.backgroundImage}
          fallbackAlt={hero.heading}
          preferredSize="large"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className={styles.heroOverlay} />
      <div className={styles.inner}>
        <Breadcrumbs items={breadcrumbs} light />
        {hero.eyebrow ? (
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#a5d66b] uppercase">
            {hero.eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold text-[#faf9f6] sm:text-5xl">
          {hero.heading}
        </h1>
        <p className="mt-4 max-w-2xl text-base text-[#faf9f6]/82 sm:text-lg">
          {hero.subheading}
        </p>

        <div className="mt-7 flex flex-wrap gap-2.5">
          {tabs.map((tab) => {
            const isCurrent = (activeSlug || "") === tab.slug;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`rounded-lg px-4 py-2 text-xs font-semibold tracking-wide transition ${
                  isCurrent
                    ? "bg-[#8bc34a] text-[#061610]"
                    : "border border-white/20 bg-white/5 text-[#faf9f6] hover:border-[#a5d66b]"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
