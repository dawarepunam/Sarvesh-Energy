"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ShowcaseSectionData } from "@/types/strapi";
import { Reveal } from "@/components/ui/Reveal";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Home.module.css";

const STAGE_SNAPSHOTS = [
  {
    num: "01",
    title: "Assess & Validate",
    note: "Resource assessment, topography, and substation evacuation screening.",
  },
  {
    num: "02",
    title: "Plan & Authorise",
    note: "Land rights, statutory approvals, and grid connectivity clearances.",
  },
  {
    num: "03",
    title: "Structure & Finance",
    note: "PPA structuring, independent engineering, and bankable close.",
  },
  {
    num: "04",
    title: "Engineer & Deliver",
    note: "Detailed IFC design, QA/QC procurement, and safe EPC execution.",
  },
  {
    num: "05",
    title: "Commission & Operate",
    note: "Grid synchronization, SCADA analytics, and preventive O&M.",
  },
];

export function DevelopmentProcessPreview({ data }: { data?: ShowcaseSectionData | null }) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (!data) return null;

  return (
    <section className={styles.sectionMuted}>
      <div className={styles.sectionInner}>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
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
          <Reveal delay={0.08} className="lg:col-span-6">
            {data.eyebrow ? <p className={styles.eyebrow}>{data.eyebrow}</p> : null}
            <h2 className={styles.sectionHeading}>{data.title}</h2>
            {data.description ? (
              <p className="mt-4 text-base leading-relaxed text-[#33403a]">
                {data.description}
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap gap-2">
              {STAGE_SNAPSHOTS.map((stage, idx) => (
                <button
                  key={stage.num}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    activeIdx === idx
                      ? "bg-[#0c291e] text-[#e1ba68] shadow-sm"
                      : "border border-[#e2ded3] bg-[#faf9f6] text-[#33403a] hover:border-[#277957]"
                  }`}
                >
                  {stage.num} · {stage.title}
                </button>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-[#e2ded3] bg-[#ffffff] p-4">
              <p className="font-mono text-xs font-semibold text-[#277957] uppercase">
                Stage {STAGE_SNAPSHOTS[activeIdx].num} — {STAGE_SNAPSHOTS[activeIdx].title}
              </p>
              <p className="mt-1 text-sm text-[#33403a]">
                {STAGE_SNAPSHOTS[activeIdx].note}
              </p>
            </div>

            <div className="mt-7">
              <Link
                href={data.cta?.href || "/development-process"}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0c291e] px-5 py-3 text-sm font-semibold text-[#faf9f6] transition hover:bg-[#133c2c]"
              >
                <span>{data.cta?.label || "Read More"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
