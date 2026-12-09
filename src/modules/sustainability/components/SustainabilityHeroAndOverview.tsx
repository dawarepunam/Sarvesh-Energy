import type { HeroSectionData, OverviewSectionData } from "@/types/strapi";
import { Breadcrumbs } from "@/modules/layout";
import { Reveal } from "@/components/ui/Reveal";
import { RichTextBlocks } from "@/components/ui/RichTextBlocks";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Sustainability.module.css";

export function SustainabilityHero({ hero }: { hero: HeroSectionData }) {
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
        <Breadcrumbs items={[{ label: "Sustainability" }]} light />
        {hero.eyebrow ? (
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#e1ba68] uppercase">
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

export function SustainabilityOverview({ data }: { data?: OverviewSectionData | null }) {
  if (!data) return null;

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            {data.eyebrow ? (
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#277957] uppercase">
                {data.eyebrow}
              </p>
            ) : null}
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0f1412]">
              {data.title}
            </h2>
            <p className="mt-4 text-lg text-[#33403a]">{data.summary}</p>
            <div className="mt-4">
              <RichTextBlocks content={data.body} />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#0c291e]">
              <StrapiImage
                media={data.image}
                fallbackAlt={data.title}
                preferredSize="large"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
