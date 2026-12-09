import type { HeroSectionData, OverviewSectionData } from "@/types/strapi";
import { Breadcrumbs } from "@/modules/layout";
import { StrapiImage } from "@/components/ui/StrapiImage";
import { RichTextBlocks } from "@/components/ui/RichTextBlocks";
import styles from "../styles/DevelopmentProcess.module.css";

export function ProcessHero({
  hero,
  overview,
}: {
  hero: HeroSectionData;
  overview?: OverviewSectionData | null;
}) {
  return (
    <>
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
          <Breadcrumbs items={[{ label: "Development Process" }]} light />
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

      {overview ? (
        <section className="py-14">
          <div className={styles.inner}>
            <div className="max-w-3xl">
              {overview.eyebrow ? (
                <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#277957] uppercase">
                  {overview.eyebrow}
                </p>
              ) : null}
              <h2 className="mt-2 font-display text-3xl font-bold text-[#0f1412]">
                {overview.title}
              </h2>
              <p className="mt-4 text-lg text-[#33403a]">{overview.summary}</p>
              <div className="mt-3">
                <RichTextBlocks content={overview.body} />
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
