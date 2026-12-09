import type { OverviewSectionData } from "@/types/strapi";
import { Reveal } from "@/components/ui/Reveal";
import { RichTextBlocks } from "@/components/ui/RichTextBlocks";
import styles from "../styles/BusinessVerticals.module.css";

export function VerticalOverview({ data }: { data?: OverviewSectionData | null }) {
  if (!data) return null;

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <Reveal className="max-w-3xl">
          {data.eyebrow ? (
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#277957] uppercase">
              {data.eyebrow}
            </p>
          ) : null}
          <h2 className="mt-2 font-display text-3xl font-bold text-[#0f1412]">
            {data.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#33403a]">{data.summary}</p>
          <div className="mt-4">
            <RichTextBlocks content={data.body} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
