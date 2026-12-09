import type { HighlightItem } from "@/types/strapi";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { Reveal } from "@/components/ui/Reveal";
import styles from "../styles/Home.module.css";

export function CompanyHighlights({
  eyebrow,
  title,
  items,
}: {
  eyebrow?: string | null;
  title?: string | null;
  items?: HighlightItem[] | null;
}) {
  if (!items || items.length === 0) return null;

  return (
    <section className={styles.sectionMuted}>
      <div className={styles.sectionInner}>
        <Reveal>
          {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
          {title ? <h2 className={styles.sectionHeading}>{title}</h2> : null}
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => (
            <Reveal key={`${item.title}-${idx}`} delay={idx * 0.06}>
              <article className={`${styles.cardSurface} flex h-full flex-col p-6`}>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0c291e] text-[#e1ba68]">
                    <DynamicIcon name={item.iconName} className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#5c6b64]">
                    0{idx + 1}
                  </span>
                </div>
                {item.metric ? (
                  <p className="mt-4 font-mono text-2xl font-bold text-[#0c291e]">
                    {item.metric}
                  </p>
                ) : null}
                <h3 className="mt-2 font-display text-lg font-semibold text-[#0f1412]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#33403a]">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
