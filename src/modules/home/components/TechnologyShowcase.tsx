import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ShowcaseSectionData } from "@/types/strapi";
import type { TechnologyItem } from "@/modules/technology/types/technology.types";
import { Reveal } from "@/components/ui/Reveal";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Home.module.css";

export function TechnologyShowcase({
  showcase,
  technologies,
}: {
  showcase?: ShowcaseSectionData | null;
  technologies?: TechnologyItem[] | null;
}) {
  if (!showcase && (!technologies || technologies.length === 0)) return null;

  return (
    <section className={styles.section}>
      <div className={styles.sectionInner}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            {showcase?.eyebrow ? (
              <p className={styles.eyebrow}>{showcase.eyebrow}</p>
            ) : null}
            <h2 className={styles.sectionHeading}>
              {showcase?.title || "Engineering & Technology Evaluation"}
            </h2>
            {showcase?.description ? (
              <p className="mt-3 text-base text-[#464844]">{showcase.description}</p>
            ) : null}
          </Reveal>

          <Link
            href={showcase?.cta?.href || "/technology"}
            className="inline-flex items-center gap-2 self-start rounded-md border border-[#121312] px-5 py-3 text-sm font-semibold text-[#121312] transition hover:bg-[#121312] hover:text-[#faf8f3]"
          >
            <span>{showcase?.cta?.label || "Explore Technology"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {technologies && technologies.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {technologies.map((tech, idx) => (
              <Reveal key={tech.documentId} delay={idx * 0.05}>
                <Link
                  href={`/technology/${tech.slug}`}
                  className={`${styles.cardSurface} group flex h-full flex-col overflow-hidden`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#1b1d1b]">
                    <StrapiImage
                      media={tech.coverImage}
                      fallbackAlt={tech.title}
                      preferredSize="medium"
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold tracking-wide text-[#9a7b3e] uppercase">
                        {tech.category}
                      </span>
                      <span className="rounded bg-[#f2ede4] px-2 py-0.5 font-mono text-[11px] font-medium text-[#464844]">
                        {tech.deploymentStatus}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold text-[#121312] group-hover:text-[#9a7b3e]">
                      {tech.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#464844]">
                      {tech.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 border-t border-[#e4dec9] pt-3 text-xs font-semibold text-[#121312] group-hover:text-[#9a7b3e]">
                      Read Specifications <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
