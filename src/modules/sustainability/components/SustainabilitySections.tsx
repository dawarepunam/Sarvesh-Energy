import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CallToActionData, HighlightItem, StrapiMedia } from "@/types/strapi";
import type { SustainabilityInitiativeItem } from "../types/sustainability.types";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { Reveal } from "@/components/ui/Reveal";
import { RichTextBlocks } from "@/components/ui/RichTextBlocks";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Sustainability.module.css";

export function EnvironmentalInitiatives({
  eyebrow,
  title,
  items,
}: {
  eyebrow?: string | null;
  title?: string | null;
  items?: SustainabilityInitiativeItem[] | null;
}) {
  if (!items || items.length === 0) return null;

  return (
    <section className={styles.sectionMuted}>
      <div className={styles.inner}>
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#277957] uppercase">
            {eyebrow || "Environmental Stewardship"}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#0f1412]">
            {title || "Environmental Initiatives"}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <Reveal key={`${item.title}-${idx}`} delay={idx * 0.05}>
              <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#e2ded3] bg-[#faf9f6]">
                {item.image ? (
                  <div className="relative aspect-[16/10] bg-[#0c291e]">
                    <StrapiImage
                      media={item.image}
                      fallbackAlt={item.title}
                      preferredSize="medium"
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                ) : null}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    {item.category ? (
                      <span className="font-semibold text-[#277957] uppercase">
                        {item.category}
                      </span>
                    ) : (
                      <span />
                    )}
                    {item.verificationStatus ? (
                      <span className="rounded bg-[#0c291e] px-2 py-0.5 font-medium text-[#e1ba68]">
                        {item.verificationStatus}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#0f1412]">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#33403a]">
                    {item.summary}
                  </p>
                  {item.impactNote ? (
                    <p className="mt-4 border-t border-[#e2ded3] pt-3 text-xs font-medium text-[#0c291e]">
                      {item.impactNote}
                    </p>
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

export function ResponsibleDevelopment({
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
    <section className="bg-[#121312] py-20 text-[#faf8f3]">
      <div className={styles.inner}>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#c8a45d] uppercase">
              Governance &amp; Communities
            </p>
            {title ? (
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#faf8f3] sm:text-4xl">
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
                  fallbackAlt={title || "Responsible Development"}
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

export function SustainabilityHighlights({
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
        <h2 className="font-display text-3xl font-semibold text-[#121312]">
          {title || "Sustainability Commitments"}
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, idx) => (
            <div
              key={`${item.title}-${idx}`}
              className="rounded-xl border border-[#e4dec9] bg-[#f2ede4]/70 p-6 transition hover:border-[#c8a45d]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#121312] text-[#c8a45d]">
                <DynamicIcon name={item.iconName} className="h-5 w-5" />
              </div>
              {item.metric ? (
                <p className="mt-4 font-mono text-2xl font-bold text-[#121312]">
                  {item.metric}
                </p>
              ) : null}
              <h3 className="mt-2 font-display text-xl font-semibold text-[#121312]">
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

export function SustainabilityCTA({ data }: { data?: CallToActionData | null }) {
  if (!data) return null;

  return (
    <section className="pb-16">
      <div className={styles.inner}>
        <div className="rounded-xl border border-[#c8a45d]/30 bg-[#121312] p-8 text-[#faf8f3] sm:p-12">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">{data.title}</h2>
          {data.description ? (
            <p className="mt-3 max-w-2xl text-sm text-[#faf8f3]/80 sm:text-base">
              {data.description}
            </p>
          ) : null}
          <div className="mt-6">
            <Link
              href={data.primaryButton?.href || "/contact#enquiry-form"}
              className="inline-flex items-center gap-2 rounded-md bg-[#c8a45d] px-6 py-3 text-sm font-semibold text-[#121312] transition hover:bg-[#e2c88c]"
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
