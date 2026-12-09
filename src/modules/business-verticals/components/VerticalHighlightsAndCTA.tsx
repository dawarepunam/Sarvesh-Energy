import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CallToActionData } from "@/types/strapi";
import type { BusinessHighlight } from "../types/business.types";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { Reveal } from "@/components/ui/Reveal";
import styles from "../styles/BusinessVerticals.module.css";

export function VerticalHighlights({
  title,
  items,
}: {
  title?: string | null;
  items?: BusinessHighlight[] | null;
}) {
  if (!items || items.length === 0) return null;

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <Reveal>
          <h2 className="font-display text-3xl font-semibold text-[#121312]">
            {title || "Vertical Capabilities"}
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <Reveal key={`${item.title}-${idx}`} delay={idx * 0.05}>
              <article className="rounded-xl border border-[#e4dec9] bg-[#f2ede4]/70 p-6 transition hover:border-[#c8a45d]">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#121312] text-[#c8a45d]">
                  <DynamicIcon name={item.iconName} className="h-5 w-5" />
                </div>
                {item.metric ? (
                  <p className="mt-4 font-mono text-xl font-bold text-[#121312]">
                    {item.metric}
                  </p>
                ) : null}
                <h3 className="mt-2 font-display text-xl font-semibold text-[#121312]">
                  {item.title}
                </h3>
                {item.description ? (
                  <p className="mt-2 text-sm text-[#464844]">{item.description}</p>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function VerticalCTA({ data }: { data?: CallToActionData | null }) {
  if (!data) return null;

  return (
    <section className="pb-20">
      <div className={styles.inner}>
        <div className="rounded-xl border border-[#c8a45d]/30 bg-[#121312] p-8 text-[#faf8f3] sm:p-12">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">{data.title}</h2>
          {data.description ? (
            <p className="mt-3 max-w-2xl text-base text-[#faf9f6]/80">
              {data.description}
            </p>
          ) : null}
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href={data.primaryButton?.href || "/contact#enquiry-form"}
              className="inline-flex items-center gap-2 rounded-lg bg-[#c89738] px-6 py-3 text-sm font-semibold text-[#061610]"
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
