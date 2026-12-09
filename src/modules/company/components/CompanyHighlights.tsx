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
              <h2 className="font-display text-3xl font-bold text-[#0f1412]">
                {title || "Corporate Highlights"}
              </h2>
            </Reveal>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {highlights.map((item, idx) => (
                <Reveal key={`${item.title}-${idx}`} delay={idx * 0.05}>
                  <article className="rounded-xl border border-[#e2ded3] bg-[#faf9f6] p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0c291e] text-[#e1ba68]">
                      <DynamicIcon name={item.iconName} className="h-5 w-5" />
                    </div>
                    {item.metric ? (
                      <p className="mt-4 font-mono text-2xl font-bold text-[#0c291e]">
                        {item.metric}
                      </p>
                    ) : null}
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#0f1412]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#33403a]">{item.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </>
        ) : null}

        {cta ? (
          <div className="mt-14 rounded-2xl bg-[#0c291e] p-8 text-[#faf9f6] sm:p-12">
            <h3 className="font-display text-2xl font-bold sm:text-3xl">{cta.title}</h3>
            {cta.description ? (
              <p className="mt-3 max-w-2xl text-base text-[#faf9f6]/80">
                {cta.description}
              </p>
            ) : null}
            <div className="mt-6">
              <Link
                href={cta.primaryButton?.href || "/contact"}
                className="inline-flex items-center gap-2 rounded-lg bg-[#c89738] px-6 py-3 text-sm font-semibold text-[#061610]"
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
