import type { OverviewSectionData } from "@/types/strapi";
import { Reveal } from "@/components/ui/Reveal";
import { RichTextBlocks } from "@/components/ui/RichTextBlocks";
import styles from "../styles/Company.module.css";

const HERITAGE_PILLARS = [
  {
    num: "01",
    title: "CRS Group Foundation",
    detail:
      "Rooted in entrepreneurial experience across infrastructure, manufacturing, real estate, education, and information technology.",
  },
  {
    num: "02",
    title: "Licensed Generation Base",
    detail:
      "Anchored by an existing 80 MW generation licence with capacity expansion to 150–200 MW currently under process.",
  },
  {
    num: "03",
    title: "Structured Governance",
    detail:
      "Guided by independent engineering diligence, regulatory compliance, and long-term commercial sustainability.",
  },
];

export function CompanyOverview({ data }: { data?: OverviewSectionData | null }) {
  if (!data) return null;

  return (
    <section className={styles.sectionMuted}>
      <div className={styles.inner}>
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            {data.eyebrow ? (
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#558b2f] uppercase">
                {data.eyebrow}
              </p>
            ) : null}
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#08291a] sm:text-4xl">
              {data.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#2a2c2a]">{data.summary}</p>
            <div className="mt-4 text-[#464844]">
              <RichTextBlocks content={data.body} />
            </div>
          </Reveal>

          <div className="grid gap-4 lg:col-span-6">
            {HERITAGE_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.num} delay={idx * 0.06}>
                <div className="flex items-start gap-4 rounded-xl border border-[#dce5d8] bg-[#ffffff] p-5 shadow-xs transition hover:border-[#8bc34a]">
                  <span className="font-mono text-xs font-bold text-[#558b2f]">
                    {pillar.num}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#08291a]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#464844]">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
