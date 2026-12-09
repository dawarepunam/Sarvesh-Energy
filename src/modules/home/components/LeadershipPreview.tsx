import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ShowcaseSectionData } from "@/types/strapi";
import { Reveal } from "@/components/ui/Reveal";
import styles from "../styles/Home.module.css";

const VERIFIED_DIRECTORS = [
  {
    name: "Chandrakant Ramchandra Sanglikar",
    initials: "CS",
    role: "Director",
    group: "CRS Group Leadership",
    summary:
      "Provides strategic guidance rooted in CRS Group's diversified track record across infrastructure, real estate, manufacturing, education and enterprise development.",
  },
  {
    name: "Apoorva Chandrakant Sanglikar",
    initials: "AS",
    role: "Director",
    group: "Engineering & Project Delivery",
    summary:
      "Drives project development, utility-scale solar and wind evaluation, institutional partnerships and structured enterprise governance.",
  },
];

export function LeadershipPreview({ data }: { data?: ShowcaseSectionData | null }) {
  if (!data) return null;

  return (
    <section className={styles.section}>
      <div className={styles.sectionInner}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            {data.eyebrow ? <p className={styles.eyebrow}>{data.eyebrow}</p> : null}
            <h2 className={styles.sectionHeading}>{data.title}</h2>
            {data.description ? (
              <p className="mt-3 text-base leading-relaxed text-[#464844]">
                {data.description}
              </p>
            ) : null}
          </Reveal>

          <Link
            href={data.cta?.href || "/company#leadership"}
            className="inline-flex items-center gap-2 self-start rounded-md bg-[#121312] px-5 py-3 text-sm font-semibold text-[#faf8f3] transition hover:bg-[#c8a45d] hover:text-[#121312]"
          >
            <span>{data.cta?.label || "Meet Leadership"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {VERIFIED_DIRECTORS.map((director, idx) => (
            <Reveal key={director.name} delay={idx * 0.06}>
              <article className={`${styles.cardSurface} flex h-full flex-col justify-between p-6 sm:p-8`}>
                <div className="flex items-start gap-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#c8a45d]/50 bg-[#121312] font-display text-2xl font-semibold text-[#e2c88c]">
                    {director.initials}
                  </div>
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-[#9a7b3e] uppercase">
                      {director.role} · {director.group}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-[#121312]">
                      {director.name}
                    </h3>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-[#464844]">
                  {director.summary}
                </p>
                <div className="mt-6 border-t border-[#e4dec9] pt-4">
                  <Link
                    href="/company#leadership"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#121312] transition hover:text-[#9a7b3e]"
                  >
                    <span>View Full Director Profile</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
