"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { CallToActionData } from "@/types/strapi";
import type { DevelopmentStageItem } from "../types/process.types";
import { RichTextBlocks } from "@/components/ui/RichTextBlocks";
import { StrapiImage } from "@/components/ui/StrapiImage";
import { StatePanel } from "@/components/ui/StatePanel";
import styles from "../styles/DevelopmentProcess.module.css";

export function ProcessStage({
  stage,
  isActive,
  onSelect,
}: {
  stage: DevelopmentStageItem;
  isActive: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isActive}
      className={`${styles.stageButton} ${isActive ? styles.stageButtonActive : ""}`}
    >
      <p
        className={`font-mono text-xs font-semibold uppercase ${
          isActive ? "text-[#a5d66b]" : "text-[#277957]"
        }`}
      >
        Stage 0{stage.stageNumber}
      </p>
      <p className="mt-1.5 font-display text-base font-semibold">{stage.title}</p>
      {stage.durationNote ? (
        <p
          className={`mt-1 text-xs ${
            isActive ? "text-[#faf9f6]/70" : "text-[#5c6b64]"
          }`}
        >
          {stage.durationNote}
        </p>
      ) : null}
    </button>
  );
}

export function ProcessDetails({
  stage,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
}: {
  stage: DevelopmentStageItem;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="mt-8 rounded-2xl border border-[#e2ded3] bg-[#faf9f6] p-6 sm:p-10">
      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#277957] uppercase">
            Stage 0{stage.stageNumber} {stage.subtitle ? `— ${stage.subtitle}` : ""}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold text-[#0f1412] sm:text-3xl">
            {stage.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-[#33403a]">
            {stage.summary}
          </p>
          <div className="mt-4">
            <RichTextBlocks content={stage.details} />
          </div>

          {stage.deliverables ? (
            <div className="mt-6 rounded-xl bg-[#f2f0ea] p-5">
              <h4 className="font-mono text-xs font-semibold tracking-wider text-[#0c291e] uppercase">
                Key Deliverables
              </h4>
              <p className="mt-2 whitespace-pre-line text-sm text-[#33403a]">
                {stage.deliverables}
              </p>
            </div>
          ) : null}
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[16/11] overflow-hidden rounded-xl bg-[#0c291e]">
            <StrapiImage
              media={stage.image}
              fallbackAlt={stage.title}
              preferredSize="medium"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e2ded3] pt-6">
        <button
          type="button"
          onClick={onPrev}
          disabled={!hasPrev}
          className="inline-flex items-center gap-2 rounded-lg border border-[#e2ded3] px-4 py-2.5 text-sm font-semibold text-[#0f1412] transition enabled:hover:border-[#0c291e] disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Previous Stage</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={!hasNext}
          className="inline-flex items-center gap-2 rounded-md bg-[#08291a] px-4 py-2.5 text-sm font-semibold text-[#f9faf8] transition enabled:hover:bg-[#8bc34a] enabled:hover:text-[#08291a] disabled:opacity-40"
        >
          <span>Next Stage</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function ProcessTimeline({
  eyebrow,
  title,
  stages,
}: {
  eyebrow?: string | null;
  title?: string | null;
  stages?: DevelopmentStageItem[] | null;
}) {
  const sorted = [...(stages ?? [])].sort((a, b) => a.stageNumber - b.stageNumber);
  const [activeIndex, setActiveIndex] = useState(0);

  if (sorted.length === 0) {
    return (
      <section className="bg-[#f2f0ea] py-16">
        <div className={styles.inner}>
          <StatePanel
            variant="empty"
            title="Development Stages Managed in Strapi"
            description="Add the five development lifecycle stages in Strapi Development Process Single Type."
          />
        </div>
      </section>
    );
  }

  const currentIndex = Math.min(activeIndex, sorted.length - 1);
  const activeStage = sorted[currentIndex];

  return (
    <section className="bg-[#f1f5ef] py-16">
      <div className={styles.inner}>
        <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#558b2f] uppercase">
          {eyebrow || "5-Stage Lifecycle"}
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-[#08291a]">
          {title || "End-to-End Project Delivery Framework"}
        </h2>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {sorted.map((stage, idx) => (
            <ProcessStage
              key={`${stage.slug}-${stage.stageNumber}`}
              stage={stage}
              isActive={idx === currentIndex}
              onSelect={() => setActiveIndex(idx)}
            />
          ))}
        </div>

        <ProcessDetails
          stage={activeStage}
          hasPrev={currentIndex > 0}
          hasNext={currentIndex < sorted.length - 1}
          onPrev={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
          onNext={() => setActiveIndex((prev) => Math.min(sorted.length - 1, prev + 1))}
        />
      </div>
    </section>
  );
}

export function ProcessCTA({ data }: { data?: CallToActionData | null }) {
  return (
    <section className="py-16">
      <div className={styles.inner}>
        <div className="rounded-xl border border-[#8bc34a]/30 bg-[#08291a] p-8 text-[#f9faf8] sm:p-12">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            {data?.title || "Partner with Sarvesh Energy Across Every Project Stage"}
          </h2>
          {data?.description ? (
            <p className="mt-3 max-w-2xl text-sm text-[#f9faf8]/80 sm:text-base">
              {data.description}
            </p>
          ) : null}
          <div className="mt-6">
            <Link
              href={data?.primaryButton?.href || "/contact#enquiry-form"}
              className="inline-flex items-center gap-2 rounded-md bg-[#8bc34a] px-6 py-3 text-sm font-semibold text-[#08291a] transition hover:bg-[#a5d66b]"
            >
              <span>{data?.primaryButton?.label || "Enquire Now"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
