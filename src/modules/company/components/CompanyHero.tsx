import type { HeroSectionData } from "@/types/strapi";
import { Breadcrumbs } from "@/modules/layout";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Company.module.css";

export function CompanyHero({ hero }: { hero: HeroSectionData }) {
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
        <Breadcrumbs items={[{ label: "Company" }]} light />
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
      </div>
    </section>
  );
}
