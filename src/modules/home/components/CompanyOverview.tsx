import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { OverviewSectionData } from "@/types/strapi";
import { Reveal } from "@/components/ui/Reveal";
import { StrapiImage } from "@/components/ui/StrapiImage";
import { RichTextBlocks } from "@/components/ui/RichTextBlocks";
import styles from "../styles/Home.module.css";

export function CompanyOverview({ data }: { data?: OverviewSectionData | null }) {
  if (!data) return null;

  return (
    <section className={styles.section}>
      <div className={styles.sectionInner}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            {data.eyebrow ? <p className={styles.eyebrow}>{data.eyebrow}</p> : null}
            <h2 className={styles.sectionHeading}>{data.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-[#33403a]">{data.summary}</p>
            <div className="mt-4">
              <RichTextBlocks content={data.body} />
            </div>
            <div className="mt-7">
              <Link
                href={data.cta?.href || "/company"}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0c291e] px-5 py-3 text-sm font-semibold text-[#faf9f6] transition hover:bg-[#133c2c]"
              >
                <span>{data.cta?.label || "Read More"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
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
