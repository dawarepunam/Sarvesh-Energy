"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import type { ShowcaseSectionData } from "@/types/strapi";
import type { ProjectItem } from "@/modules/projects/types/project.types";
import { Reveal } from "@/components/ui/Reveal";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Home.module.css";

export function FeaturedProjects({
  showcase,
  projects,
}: {
  showcase?: ShowcaseSectionData | null;
  projects?: ProjectItem[] | null;
}) {
  const items = projects ?? [];
  const [startIndex, setStartIndex] = useState(0);

  if (!showcase && items.length === 0) return null;

  const canSlide = items.length > 1;
  const rotatePrev = () =>
    setStartIndex((prev) => (prev - 1 + items.length) % items.length);
  const rotateNext = () => setStartIndex((prev) => (prev + 1) % items.length);

  const orderedItems =
    items.length > 0
      ? items.map((_, idx) => items[(startIndex + idx) % items.length])
      : [];

  return (
    <section className={styles.sectionMuted}>
      <div className={styles.sectionInner}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            {showcase?.eyebrow ? (
              <p className={styles.eyebrow}>{showcase.eyebrow}</p>
            ) : null}
            <h2 className={styles.sectionHeading}>
              {showcase?.title || "Featured Projects & Pipeline Concepts"}
            </h2>
            {showcase?.description ? (
              <p className="mt-3 text-base text-[#464844]">{showcase.description}</p>
            ) : null}
          </Reveal>

          <div className="flex items-center gap-3 self-start md:self-auto">
            {canSlide ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={rotatePrev}
                  aria-label="Previous project"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#dce5d8] bg-[#ffffff] text-[#08291a] transition hover:border-[#8bc34a]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={rotateNext}
                  aria-label="Next project"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#dce5d8] bg-[#ffffff] text-[#08291a] transition hover:border-[#8bc34a]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            ) : null}

            <Link
              href={showcase?.cta?.href || "/projects"}
              className="inline-flex items-center gap-2 rounded-md bg-[#08291a] px-5 py-3 text-sm font-semibold text-[#f9faf8] transition hover:bg-[#8bc34a] hover:text-[#08291a]"
            >
              <span>{showcase?.cta?.label || "View All Projects"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {orderedItems.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {orderedItems.map((project, idx) => (
              <Reveal key={`${project.documentId}-${startIndex}`} delay={idx * 0.05}>
                <Link
                  href={`/projects/${project.slug}`}
                  className={`${styles.cardSurface} group flex h-full flex-col overflow-hidden`}
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0d3b26]">
                    <StrapiImage
                      media={project.heroImage}
                      fallbackAlt={project.title}
                      preferredSize="medium"
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded border border-[#8bc34a]/40 bg-[#08291a]/88 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#a5d66b] uppercase">
                      {project.projectStatus}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#558b2f]">
                      <span className="uppercase tracking-wider">{project.projectType}</span>
                      <span className="font-mono font-semibold text-[#08291a]">
                        {project.capacityLabel}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-[#08291a] group-hover:text-[#558b2f]">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-[#464844]">
                      {project.summary}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-[#dce5d8] pt-3 text-xs text-[#6b6d69]">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#558b2f]" />
                        {project.location}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#08291a] group-hover:text-[#558b2f]">
                        View Project Details <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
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
