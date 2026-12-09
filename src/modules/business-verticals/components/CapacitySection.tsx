import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { StatItem } from "@/types/strapi";
import type { BusinessSectionData } from "../types/business.types";
import { Reveal } from "@/components/ui/Reveal";
import { RichTextBlocks } from "@/components/ui/RichTextBlocks";
import styles from "../styles/BusinessVerticals.module.css";

export function CapacitySection({
  section,
  metrics,
}: {
  section?: BusinessSectionData | null;
  metrics?: StatItem[] | null;
}) {
  if (!section && (!metrics || metrics.length === 0)) return null;

  return (
    <section id="generation-capacity" className="bg-[#121312] py-20 text-[#faf8f3]">
      <div className={styles.inner}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#c8a45d] uppercase">
              {section?.eyebrow || "Generation Capacity"}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#faf8f3] sm:text-4xl">
              {section?.title || "Portfolio & Generation Capacity"}
            </h2>
            {section?.summary ? (
              <p className="mt-3 text-base text-[#faf8f3]/80">{section.summary}</p>
            ) : null}
          </Reveal>

          <Link
            href="/contact?category=Generation%20Capacity#enquiry-form"
            className="inline-flex items-center gap-2 self-start rounded-md bg-[#c8a45d] px-5 py-3 text-sm font-semibold text-[#121312] transition hover:bg-[#e2c88c]"
          >
            <span>Enquire on Capacity</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {section?.description ? (
          <div className="mt-6 max-w-3xl text-[#faf9f6]/80">
            <RichTextBlocks
              content={section.description}
              className="space-y-4 text-[#faf9f6]/80 leading-relaxed"
            />
          </div>
        ) : null}

        {metrics && metrics.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric, idx) => (
              <Reveal key={`${metric.label}-${idx}`} delay={idx * 0.06}>
                <div className="rounded-xl border border-[#c8a45d]/25 bg-[#1b1d1b] p-6 transition hover:border-[#c8a45d]/60">
                  <div className="font-mono text-3xl font-bold text-[#c8a45d]">
                    {metric.value}
                    {metric.unit ? (
                      <span className="ml-1 text-base font-medium text-[#faf9f6]/75">
                        {metric.unit}
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-2 text-base font-semibold text-[#faf9f6]">
                    {metric.label}
                  </div>
                  {metric.caption ? (
                    <p className="mt-1.5 text-sm text-[#faf9f6]/75">{metric.caption}</p>
                  ) : null}
                  {metric.verificationNote ? (
                    <p className="mt-3 border-t border-white/10 pt-2 text-xs text-[#e1ba68]/85">
                      {metric.verificationNote}
                    </p>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
