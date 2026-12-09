import type { StatItem } from "@/types/strapi";
import { Reveal } from "@/components/ui/Reveal";
import styles from "../styles/Home.module.css";

export function GenerationCapacity({
  eyebrow,
  title,
  description,
  stats,
}: {
  eyebrow?: string | null;
  title?: string | null;
  description?: string | null;
  stats?: StatItem[] | null;
}) {
  if (!stats || stats.length === 0) return null;

  return (
    <section className={styles.section}>
      <div className={styles.sectionInner}>
        <Reveal className="max-w-2xl">
          {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
          {title ? <h2 className={styles.sectionHeading}>{title}</h2> : null}
          {description ? (
            <p className="mt-3 text-base text-[#33403a]">{description}</p>
          ) : null}
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, idx) => (
            <Reveal key={`${item.label}-${idx}`} delay={idx * 0.06}>
              <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#e2ded3] bg-[#ffffff] p-6 shadow-xs transition hover:-translate-y-1 hover:border-[#277957]">
                <div>
                  <div className="h-1 w-10 rounded-full bg-gradient-to-r from-[#277957] to-[#c89738]" />
                  <div className="mt-4 font-mono text-2xl font-bold text-[#0c291e] sm:text-3xl">
                    {item.value}
                    {item.unit ? (
                      <span className="ml-1 text-base font-medium text-[#277957]">
                        {item.unit}
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-2 text-base font-semibold text-[#0f1412]">
                    {item.label}
                  </div>
                  {item.caption ? (
                    <p className="mt-1.5 text-sm text-[#33403a]">{item.caption}</p>
                  ) : null}
                </div>
                {item.verificationNote ? (
                  <p className="mt-4 border-t border-[#e2ded3] pt-3 text-xs font-semibold text-[#277957]">
                    {item.verificationNote}
                  </p>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
