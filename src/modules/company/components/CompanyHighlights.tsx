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
              <h2 className="font-display text-3xl font-semibold text-[#08291a]">
                {title || "Corporate Highlights"}
              </h2>
            </Reveal>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {highlights.map((item, idx) => (
                <Reveal key={`${item.title}-${idx}`} delay={idx * 0.05}>
                  <article className="rounded-xl border border-[#dce5d8] bg-[#ffffff] p-6 shadow-xs transition hover:border-[#8bc34a]">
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
                  </article>
                </Reveal>
              ))}
            </div>
          </>
        ) : null}

        {cta ? (
          <div className="mt-14 rounded-xl border border-[#8bc34a]/30 bg-[#08291a] p-8 text-[#f9faf8] sm:p-12">
            <h3 className="font-display text-3xl font-semibold sm:text-4xl">{cta.title}</h3>
            {cta.description ? (
              <p className="mt-3 max-w-2xl text-base text-[#f9faf8]/80">
                {cta.description}
              </p>
            ) : null}
            <div className="mt-6">
              <Link
                href={cta.primaryButton?.href || "/contact"}
                className="inline-flex items-center gap-2 rounded-md bg-[#8bc34a] px-6 py-3 text-sm font-semibold text-[#08291a] transition hover:bg-[#a5d66b]"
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
