import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ShowcaseSectionData } from "@/types/strapi";
import { Reveal } from "@/components/ui/Reveal";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Home.module.css";

const FUTURE_PILLARS = [
  { label: "Solar Energy", status: "150 MW Proposed" },
  { label: "Wind Energy", status: "Expansion Evaluation" },
  { label: "Hybrid Renewable Energy", status: "Proposed Concept" },
  { label: "Energy Storage (BESS)", status: "Future Evaluation" },
  { label: "Digital Asset Management", status: "SCADA & Telemetry" },
];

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
              <p className="mt-4 text-base leading-relaxed text-[#464844]">
                {data.description}
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap gap-2.5">
              {FUTURE_PILLARS.map((pillar) => (
                <div
                  key={pillar.label}
                  className="inline-flex items-center gap-2 rounded-md border border-[#dce5d8] bg-[#f1f5ef]/80 px-3 py-2 text-xs"
                >
                  <span className="font-semibold text-[#08291a]">{pillar.label}</span>
                  <span className="font-mono text-[10px] text-[#558b2f] uppercase">
                    · {pillar.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <Link
                href={data.cta?.href || "/future-growth"}
                className="inline-flex items-center gap-2 rounded-md border border-[#08291a] px-6 py-3 text-sm font-semibold text-[#08291a] transition hover:bg-[#08291a] hover:text-[#f9faf8]"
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
