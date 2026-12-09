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
            <p className={styles.eyebrow}>
              {data.eyebrow || "01 | Company Introduction"}
            </p>
            <h2 className={styles.sectionHeading}>
              Building a Sustainable Energy Future
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#2a2c2a]">
              {data.summary}
            </p>
            <div className="mt-4 text-[#464844]">
              <RichTextBlocks content={data.body} />
            </div>

            <div className="mt-6 grid gap-4 border-t border-[#e4dec9] pt-6 sm:grid-cols-2">
              <div className="rounded-lg border border-[#e4dec9] bg-[#f2ede4]/70 p-4">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#9a7b3e] uppercase">
                  Our Vision
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2a2c2a]">
                  To grow as a trusted renewable energy enterprise delivering sustainable power through responsible investment and strategic infrastructure.
                </p>
              </div>
              <div className="rounded-lg border border-[#e4dec9] bg-[#f2ede4]/70 p-4">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#9a7b3e] uppercase">
                  Our Mission
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2a2c2a]">
                  Developing technically sound, commercially viable wind and solar solutions guided by governance and environmental responsibility.
                </p>
              </div>
            </div>

            <div className="mt-7">
              <Link
                href={data.cta?.href || "/company"}
                className="inline-flex items-center gap-2 rounded-md bg-[#121312] px-6 py-3 text-sm font-semibold text-[#faf8f3] transition hover:bg-[#c8a45d] hover:text-[#121312]"
              >
                <span>{data.cta?.label || "Explore Company Profile"}</span>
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
