import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BusinessSectionData } from "../types/business.types";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { Reveal } from "@/components/ui/Reveal";
import { RichTextBlocks } from "@/components/ui/RichTextBlocks";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/BusinessVerticals.module.css";

function VerticalSectionLayout({
  id,
  section,
  muted = false,
  reverse = false,
  detailHref,
}: {
  id: string;
  section?: BusinessSectionData | null;
  muted?: boolean;
  reverse?: boolean;
  detailHref: string;
}) {
  if (!section) return null;

  return (
    <section id={id} className={muted ? styles.sectionMuted : styles.section}>
      <div className={styles.inner}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
            <div className="flex flex-wrap items-center gap-3">
              {section.eyebrow ? (
                <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#277957] uppercase">
                  {section.eyebrow}
                </p>
              ) : null}
              {section.capacityStatus ? (
                <span className="rounded-md bg-[#0c291e] px-2.5 py-0.5 text-xs font-semibold text-[#e1ba68]">
                  {section.capacityStatus}
                </span>
              ) : null}
            </div>

            <h2 className="mt-3 font-display text-3xl font-bold text-[#0f1412]">
              {section.title}
            </h2>
            {section.capacityLabel ? (
              <p className="mt-2 font-mono text-base font-semibold text-[#277957]">
                {section.capacityLabel}
              </p>
            ) : null}
            <p className="mt-4 text-base leading-relaxed text-[#33403a]">
              {section.summary}
            </p>
            <div className="mt-3">
              <RichTextBlocks content={section.description} />
            </div>

            {section.highlights && section.highlights.length > 0 ? (
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {section.highlights.map((item, idx) => (
                  <div
                    key={`${item.title}-${idx}`}
                    className="rounded-lg border border-[#e2ded3] bg-[#faf9f6] p-4"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#0f1412]">
                      <DynamicIcon name={item.iconName} className="h-4 w-4 text-[#277957]" />
                      <span>{item.title}</span>
                    </div>
                    {item.metric ? (
                      <p className="mt-1 font-mono text-sm font-bold text-[#0c291e]">
                        {item.metric}
                      </p>
                    ) : null}
                    {item.description ? (
                      <p className="mt-1 text-xs text-[#5c6b64]">{item.description}</p>
                    ) : null}
                  </div>
                ))}
              </div>
            ) : null}

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={section.cta?.href || detailHref}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0c291e] px-5 py-3 text-sm font-semibold text-[#faf9f6] transition hover:bg-[#133c2c]"
              >
                <span>{section.cta?.label || "Learn More"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/contact?category=${encodeURIComponent(section.title)}#enquiry-form`}
                className="inline-flex items-center rounded-lg border border-[#0c291e] px-5 py-3 text-sm font-semibold text-[#0c291e] transition hover:bg-[#0c291e] hover:text-[#faf9f6]"
              >
                Enquire Now
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className={`lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#0c291e]">
              <StrapiImage
                media={section.image}
                fallbackAlt={section.title}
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

export function WindEnergySection({ section }: { section?: BusinessSectionData | null }) {
  return (
    <VerticalSectionLayout
      id="wind-energy"
      section={section}
      muted
      detailHref="/business-verticals/wind-energy"
    />
  );
}

export function SolarEnergySection({ section }: { section?: BusinessSectionData | null }) {
  return (
    <VerticalSectionLayout
      id="solar-energy"
      section={section}
      reverse
      detailHref="/business-verticals/solar-energy"
    />
  );
}
