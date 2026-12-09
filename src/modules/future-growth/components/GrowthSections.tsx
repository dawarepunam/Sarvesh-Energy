import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { CallToActionData, HighlightItem, StrapiMedia } from "@/types/strapi";
import type { GrowthPlanItem } from "../types/future-growth.types";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { Reveal } from "@/components/ui/Reveal";
import { RichTextBlocks } from "@/components/ui/RichTextBlocks";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/FutureGrowth.module.css";

export function ExpansionPlans({
  eyebrow,
  title,
  plans,
}: {
  eyebrow?: string | null;
  title?: string | null;
  plans?: GrowthPlanItem[] | null;
}) {
  if (!plans || plans.length === 0) return null;

  return (
    <section className={styles.sectionMuted}>
      <div className={styles.inner}>
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#277957] uppercase">
            {eyebrow || "Pipeline & Roadmap"}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#0f1412]">
            {title || "Proposed & Approved Expansion Plans"}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, idx) => (
            <Reveal key={`${plan.title}-${idx}`} delay={idx * 0.05}>
              <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#e2ded3] bg-[#faf9f6]">
                {plan.image ? (
                  <div className="relative aspect-[16/10] bg-[#0c291e]">
                    <StrapiImage
                      media={plan.image}
                      fallbackAlt={plan.title}
                      preferredSize="medium"
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                ) : null}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded px-2.5 py-0.5 text-xs font-semibold ${
                        plan.planStatus === "Approved" || plan.planStatus === "In Progress"
                          ? "bg-[#277957] text-[#faf9f6]"
                          : "bg-[#0c291e] text-[#a5d66b]"
                      }`}
                    >
                      {plan.planStatus}
                    </span>
                    {plan.horizon ? (
                      <span className="font-mono text-xs text-[#5c6b64]">
                        {plan.horizon}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-[#0f1412]">
                    {plan.title}
                  </h3>
                  {plan.targetCapacity ? (
                    <p className="mt-1 font-mono text-base font-bold text-[#0c291e]">
                      {plan.targetCapacity}
                    </p>
                  ) : null}
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#33403a]">
                    {plan.summary}
                  </p>

                  {plan.region ? (
                    <div className="mt-4 flex items-center gap-1.5 border-t border-[#e2ded3] pt-3 text-xs text-[#5c6b64]">
                      <MapPin className="h-3.5 w-3.5 text-[#277957]" />
                      <span>{plan.region}</span>
                    </div>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FutureOpportunities({
  title,
  summary,
  body,
  image,
}: {
  title?: string | null;
  summary?: string | null;
  body?: string | null;
  image?: StrapiMedia | null;
}) {
  if (!title && !summary) return null;

  return (
    <section className="bg-[#08291a] py-20 text-[#f9faf8]">
      <div className={styles.inner}>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#8bc34a] uppercase">
              Strategic Horizons
            </p>
            {title ? (
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#f9faf8] sm:text-4xl">
                {title}
              </h2>
            ) : null}
            {summary ? (
              <p className="mt-4 text-base leading-relaxed text-[#faf9f6]/82">
                {summary}
              </p>
            ) : null}
            <div className="mt-4">
              <RichTextBlocks
                content={body}
                className="space-y-4 text-[#faf9f6]/78 leading-relaxed"
              />
            </div>
          </Reveal>
          {image ? (
            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10">
                <StrapiImage
                  media={image}
                  fallbackAlt={title || "Future Opportunities"}
                  preferredSize="large"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function GrowthHighlights({
  title,
  highlights,
}: {
  title?: string | null;
  highlights?: HighlightItem[] | null;
}) {
  if (!highlights || highlights.length === 0) return null;

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className="font-display text-3xl font-semibold text-[#08291a]">
          {title || "Strategic Growth Pillars"}
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, idx) => (
            <div
              key={`${item.title}-${idx}`}
              className="rounded-xl border border-[#dce5d8] bg-[#f1f5ef]/70 p-6 transition hover:border-[#8bc34a]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#08291a] text-[#8bc34a]">
                <DynamicIcon name={item.iconName} className="h-5 w-5" />
              </div>
              {item.metric ? (
                <p className="mt-4 font-mono text-2xl font-bold text-[#08291a]">
                  {item.metric}
                </p>
              ) : null}
              <h3 className="mt-2 font-display text-xl font-semibold text-[#08291a]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[#464844]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FutureGrowthCTA({ data }: { data?: CallToActionData | null }) {
  if (!data) return null;

  return (
    <section className="pb-16">
      <div className={styles.inner}>
        <div className="rounded-xl border border-[#8bc34a]/30 bg-[#08291a] p-8 text-[#f9faf8] sm:p-12">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">{data.title}</h2>
          {data.description ? (
            <p className="mt-3 max-w-2xl text-sm text-[#f9faf8]/80 sm:text-base">
              {data.description}
            </p>
          ) : null}
          <div className="mt-6">
            <Link
              href={data.primaryButton?.href || "/contact#enquiry-form"}
              className="inline-flex items-center gap-2 rounded-md bg-[#8bc34a] px-6 py-3 text-sm font-semibold text-[#08291a] transition hover:bg-[#a5d66b]"
            >
              <span>{data.primaryButton?.label || "Enquire Now"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
