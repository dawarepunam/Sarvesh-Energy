import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ShowcaseSectionData } from "@/types/strapi";
import { Reveal } from "@/components/ui/Reveal";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Home.module.css";

export function FutureGrowthPreview({ data }: { data?: ShowcaseSectionData | null }) {
  if (!data) return null;

  return (
    <section className={styles.section}>
      <div className={styles.sectionInner}>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            {data.eyebrow ? <p className={styles.eyebrow}>{data.eyebrow}</p> : null}
            <h2 className={styles.sectionHeading}>{data.title}</h2>
            {data.description ? (
              <p className="mt-4 text-base leading-relaxed text-[#33403a]">
                {data.description}
              </p>
            ) : null}
            <div className="mt-7">
              <Link
                href={data.cta?.href || "/future-growth"}
                className="inline-flex items-center gap-2 rounded-lg border border-[#0c291e] px-5 py-3 text-sm font-semibold text-[#0c291e] transition hover:bg-[#0c291e] hover:text-[#faf9f6]"
              >
                <span>{data.cta?.label || "Explore Growth Roadmap"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className={styles.mediaFrame}>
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
