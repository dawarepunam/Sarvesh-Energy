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
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#558b2f] uppercase">
            {eyebrow || "Core Values"}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#08291a]">
            {title || "Principles Guiding Our Work"}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((val, idx) => (
            <Reveal key={`${val.title}-${idx}`} delay={idx * 0.05}>
              <article className="flex h-full flex-col rounded-xl border border-[#dce5d8] bg-[#f1f5ef]/70 p-6 transition hover:border-[#8bc34a]">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#08291a] text-[#8bc34a]">
                  <DynamicIcon name={val.iconName} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-[#08291a]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#464844]">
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
