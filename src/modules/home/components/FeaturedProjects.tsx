import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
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
  if (!showcase && (!projects || projects.length === 0)) return null;

  return (
    <section className={styles.sectionMuted}>
      <div className={styles.sectionInner}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            {showcase?.eyebrow ? (
              <p className={styles.eyebrow}>{showcase.eyebrow}</p>
            ) : null}
            <h2 className={styles.sectionHeading}>
              {showcase?.title || "Featured Projects"}
            </h2>
            {showcase?.description ? (
              <p className="mt-3 text-base text-[#33403a]">{showcase.description}</p>
            ) : null}
          </Reveal>

          <Link
            href={showcase?.cta?.href || "/projects"}
            className="inline-flex items-center gap-2 self-start rounded-lg bg-[#0c291e] px-5 py-3 text-sm font-semibold text-[#faf9f6] transition hover:bg-[#133c2c]"
          >
            <span>{showcase?.cta?.label || "View All Projects"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {projects && projects.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, idx) => (
              <Reveal key={project.documentId} delay={idx * 0.06}>
                <Link
                  href={`/projects/${project.slug}`}
                  className={`${styles.cardSurface} group flex h-full flex-col overflow-hidden`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c291e]">
                    <StrapiImage
                      media={project.heroImage}
                      fallbackAlt={project.title}
                      preferredSize="medium"
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-md bg-[#061610]/85 px-2.5 py-1 text-xs font-semibold text-[#e1ba68]">
                      {project.projectStatus}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#277957]">
                      <span>{project.projectType}</span>
                      <span className="font-mono text-[#0c291e]">{project.capacityLabel}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold text-[#0f1412] group-hover:text-[#0c291e]">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 flex-1 text-sm text-[#33403a]">
                      {project.summary}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-[#e2ded3] pt-3 text-xs text-[#5c6b64]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#277957]" />
                        {project.location}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#0c291e]">
                        Details <ArrowRight className="h-3.5 w-3.5" />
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
