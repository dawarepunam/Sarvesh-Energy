import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { TechnologyBenefit, TechnologyItem } from "../types/technology.types";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { RichTextBlocks } from "@/components/ui/RichTextBlocks";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Technology.module.css";

export function TechnologyDetails({ item }: { item: TechnologyItem }) {
  return (
    <section className="py-14">
      <div className={styles.inner}>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#0c291e]">
              <StrapiImage
                media={item.coverImage}
                fallbackAlt={item.title}
                preferredSize="large"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>

            <div className="mt-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold tracking-wide text-[#277957] uppercase">
                  {item.category}
                </span>
                <span className="rounded-md bg-[#0c291e] px-2.5 py-0.5 text-xs font-semibold text-[#a5d66b]">
                  {item.deploymentStatus}
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#0f1412]">
                Engineering Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#33403a]">
                {item.summary}
              </p>
              <div className="mt-4">
                <RichTextBlocks content={item.description} />
              </div>
            </div>
          </div>

          <aside className="space-y-4 lg:col-span-5">
            {item.features && item.features.length > 0 ? (
              <div className="rounded-xl border border-[#e2ded3] bg-[#f2f0ea] p-6">
                <h3 className="font-display text-lg font-semibold text-[#0f1412]">
                  Technical Characteristics
                </h3>
                <div className="mt-4 space-y-4">
                  {item.features.map((feat, idx) => (
                    <div
                      key={`${feat.title}-${idx}`}
                      className="border-b border-[#e2ded3] pb-3.5 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-semibold text-[#0f1412]">{feat.title}</h4>
                        {feat.metric ? (
                          <span className="font-mono text-xs font-bold text-[#277957]">
                            {feat.metric}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-sm text-[#33403a]">{feat.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </aside>
        </div>

        {item.gallery && item.gallery.length > 0 ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {item.gallery.map((img, idx) => (
              <div
                key={`${img.id}-${idx}`}
                className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#0c291e]"
              >
                <StrapiImage
                  media={img}
                  fallbackAlt={`${item.title} visual ${idx + 1}`}
                  preferredSize="medium"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function TechnologyBenefits({
  benefits,
}: {
  benefits?: TechnologyBenefit[] | null;
}) {
  if (!benefits || benefits.length === 0) return null;

  return (
    <section className="bg-[#f1f5ef] py-14">
      <div className={styles.inner}>
        <h2 className="font-display text-3xl font-semibold text-[#08291a]">
          Operational &amp; Yield Benefits
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, idx) => (
            <div
              key={`${benefit.title}-${idx}`}
              className="rounded-xl border border-[#dce5d8] bg-[#ffffff] p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#08291a] text-[#8bc34a]">
                <DynamicIcon name={benefit.iconName} className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-[#0f1412]">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm text-[#33403a]">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TechnologyCTA({ title }: { title?: string }) {
  return (
    <section className="py-14">
      <div className={styles.inner}>
        <div className="rounded-xl border border-[#8bc34a]/30 bg-[#08291a] p-8 text-[#f9faf8] sm:p-12">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            {title
              ? `Discuss ${title} Engineering`
              : "Discuss Technical Specifications with Our Engineering Team"}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[#f9faf8]/80 sm:text-base">
            Connect with Sarvesh Energy for engineering evaluations, plant design, or grid integration inquiries.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/contact?category=Technology%20%26%20Engineering#enquiry-form"
              className="inline-flex items-center gap-2 rounded-md bg-[#8bc34a] px-6 py-3 text-sm font-semibold text-[#08291a] transition hover:bg-[#a5d66b]"
            >
              <span>Enquire Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/technology"
              className="inline-flex items-center rounded-md border border-[#f9faf8]/30 px-6 py-3 text-sm font-semibold text-[#f9faf8] transition hover:border-[#8bc34a] hover:text-[#a5d66b]"
            >
              All Technologies
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
