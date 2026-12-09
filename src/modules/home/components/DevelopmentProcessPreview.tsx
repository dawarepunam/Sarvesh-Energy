"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, Cpu, FileCheck2, Landmark, ShieldCheck } from "lucide-react";
import type { ShowcaseSectionData } from "@/types/strapi";
import { Reveal } from "@/components/ui/Reveal";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Home.module.css";

const STAGE_SNAPSHOTS = [
  {
    num: "01",
    title: "Assess & Validate",
    note: "Resource assessment, topography, land screening, and substation evacuation feasibility.",
    Icon: Compass,
  },
  {
    num: "02",
    title: "Plan & Authorise",
    note: "Land rights, statutory approvals, and state/central grid connectivity clearances.",
    Icon: FileCheck2,
  },
  {
    num: "03",
    title: "Structure & Finance",
    note: "PPA structuring, independent engineering diligence, and bankable financial close.",
    Icon: Landmark,
  },
  {
    num: "04",
    title: "Engineer & Deliver",
    note: "Detailed IFC design, tier-one QA/QC procurement, and safe EPC execution.",
    Icon: Cpu,
  },
  {
    num: "05",
    title: "Commission & Operate",
    note: "Grid synchronization, SCADA performance analytics, and preventive O&M.",
    Icon: ShieldCheck,
  },
];

export function DevelopmentProcessPreview({ data }: { data?: ShowcaseSectionData | null }) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (!data) return null;

  const active = STAGE_SNAPSHOTS[activeIdx] ?? STAGE_SNAPSHOTS[0];

  return (
    <section className={styles.sectionMuted}>
      <div className={styles.sectionInner}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            {data.eyebrow ? <p className={styles.eyebrow}>{data.eyebrow}</p> : null}
            <h2 className={styles.sectionHeading}>{data.title}</h2>
            {data.description ? (
              <p className="mt-3 text-base leading-relaxed text-[#464844]">
                {data.description}
              </p>
            ) : null}
          </Reveal>

          <Link
            href={data.cta?.href || "/development-process"}
            className="inline-flex items-center gap-2 self-start rounded-md bg-[#121312] px-5 py-3 text-sm font-semibold text-[#faf8f3] transition hover:bg-[#c8a45d] hover:text-[#121312]"
          >
            <span>{data.cta?.label || "Full Development Process"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 5-Stage Connected Interactive Timeline */}
        <div className="relative mt-10">
          <div
            className="pointer-events-none absolute top-6 left-8 right-8 hidden h-px bg-[#c8a45d]/40 lg:block"
            aria-hidden="true"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {STAGE_SNAPSHOTS.map((stage, idx) => {
              const Icon = stage.Icon;
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={stage.num}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative flex flex-col items-start rounded-xl border p-5 text-left transition ${
                    isSelected
                      ? "border-[#c8a45d] bg-[#121312] text-[#faf8f3] shadow-lg"
                      : "border-[#e4dec9] bg-[#ffffff] text-[#121312] hover:border-[#c8a45d]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full border ${
                        isSelected
                          ? "border-[#c8a45d] bg-[#c8a45d] text-[#121312]"
                          : "border-[#e4dec9] bg-[#faf8f3] text-[#9a7b3e]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isSelected ? "text-[#e2c88c]" : "text-[#6b6d69]"
                      }`}
                    >
                      {stage.num}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold">
                    {stage.title}
                  </h3>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      isSelected ? "text-[#faf8f3]/80" : "text-[#464844]"
                    }`}
                  >
                    {stage.note}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid items-center gap-8 rounded-xl border border-[#e4dec9] bg-[#ffffff] p-6 lg:grid-cols-12 lg:p-8">
          <div className="lg:col-span-5">
            <div className={styles.mediaFrame}>
              <StrapiImage
                media={data.image}
                fallbackAlt={data.title}
                preferredSize="large"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#9a7b3e] uppercase">
              Active Stage {active.num} of 05
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#121312] sm:text-3xl">
              {active.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#464844]">
              {active.note}
            </p>
            <div className="mt-6">
              <Link
                href="/development-process"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#121312] transition hover:text-[#9a7b3e]"
              >
                <span>Explore Complete 5-Stage Lifecycle</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
