import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CallToActionData, HighlightItem } from "@/types/strapi";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { Reveal } from "@/components/ui/Reveal";
import styles from "../styles/Company.module.css";

export function CompanyHighlights({
  title,
  highlights,
  cta,
}: {
  title?: string | null;
  highlights?: HighlightItem[] | null;
  cta?: CallToActionData | null;
}) {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        {highlights && highlights.length > 0 ? (
          <>
            <Reveal>
              <h2 className="font-display text-3xl font-semibold text-[#121312]">
                {title || "Corporate Highlights"}
              </h2>
            </Reveal>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {highlights.map((item, idx) => (
                <Reveal key={`${item.title}-${idx}`} delay={idx * 0.05}>
                  <article className="rounded-xl border border-[#e4dec9] bg-[#ffffff] p-6 shadow-xs transition hover:border-[#c8a45d]">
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
                  </article>
                </Reveal>
              ))}
            </div>
          </>
        ) : null}

        {cta ? (
          <div className="mt-14 rounded-xl border border-[#c8a45d]/30 bg-[#121312] p-8 text-[#faf8f3] sm:p-12">
            <h3 className="font-display text-3xl font-semibold sm:text-4xl">{cta.title}</h3>
            {cta.description ? (
              <p className="mt-3 max-w-2xl text-base text-[#faf8f3]/80">
                {cta.description}
              </p>
            ) : null}
            <div className="mt-6">
              <Link
                href={cta.primaryButton?.href || "/contact"}
                className="inline-flex items-center gap-2 rounded-md bg-[#c8a45d] px-6 py-3 text-sm font-semibold text-[#121312] transition hover:bg-[#e2c88c]"
              >
                <span>{cta.primaryButton?.label || "Contact Us"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
