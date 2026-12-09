import type { CoreValueItem } from "../types/company.types";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { Reveal } from "@/components/ui/Reveal";
import styles from "../styles/Company.module.css";

export function CoreValues({
  eyebrow,
  title,
  values,
}: {
  eyebrow?: string | null;
  title?: string | null;
  values?: CoreValueItem[] | null;
}) {
  if (!values || values.length === 0) return null;

  return (
    <section id="core-values" className={styles.section}>
      <div className={styles.inner}>
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#277957] uppercase">
            {eyebrow || "Core Values"}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#0f1412]">
            {title || "Principles Guiding Our Work"}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((val, idx) => (
            <Reveal key={`${val.title}-${idx}`} delay={idx * 0.05}>
              <article className="flex h-full flex-col rounded-xl border border-[#e2ded3] bg-[#f2f0ea] p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0c291e] text-[#e1ba68]">
                  <DynamicIcon name={val.iconName} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-[#0f1412]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#33403a]">
                  {val.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
