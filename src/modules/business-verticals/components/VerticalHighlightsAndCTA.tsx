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
          <h2 className="font-display text-3xl font-semibold text-[#08291a]">
            {title || "Vertical Capabilities"}
          </h2>
        </Reveal>
        <div className="mt-8 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <Reveal key={`${item.title}-${idx}`} delay={idx * 0.05} className="h-full">
              <article className="flex h-full flex-col rounded-xl border border-[#dce5d8] bg-[#f1f5ef]/70 p-6 transition hover:border-[#8bc34a]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#08291a] text-[#8bc34a]">
                  <DynamicIcon name={item.iconName} className="h-5 w-5" />
                </div>
                {item.metric ? (
                  <p className="mt-4 font-mono text-xl font-bold text-[#08291a]">
                    {item.metric}
                  </p>
                ) : null}
                <h3 className="mt-3 font-display text-xl font-semibold text-[#08291a]">
                  {item.title}
                </h3>
                {item.description ? (
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#464844]">
                    {item.description}
                  </p>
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
        <div className="rounded-xl border border-[#8bc34a]/30 bg-[#08291a] p-8 text-[#f9faf8] sm:p-12">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">{data.title}</h2>
          {data.description ? (
            <p className="mt-3 max-w-2xl text-base text-[#faf9f6]/80">
              {data.description}
            </p>
          ) : null}
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href={data.primaryButton?.href || "/contact#enquiry-form"}
              className="inline-flex items-center gap-2 rounded-lg bg-[#8bc34a] px-6 py-3 text-sm font-semibold text-[#061610]"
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
