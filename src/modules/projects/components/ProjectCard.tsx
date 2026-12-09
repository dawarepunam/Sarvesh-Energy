import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { ProjectItem } from "../types/project.types";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Projects.module.css";

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <Link href={`/projects/${project.slug}`} className={`${styles.card} group flex h-full flex-col`}>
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
        <div className="flex items-center justify-between gap-2 text-xs font-semibold">
          <span className="text-[#277957] uppercase">{project.projectType}</span>
          <span className="font-mono text-[#0c291e]">{project.capacityLabel}</span>
        </div>

        <h2 className="mt-2 font-display text-xl font-semibold text-[#0f1412] group-hover:text-[#0c291e]">
          {project.title}
        </h2>

        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#33403a]">
          {project.summary}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-[#e2ded3] pt-3.5 text-xs text-[#5c6b64]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#277957]" />
            {project.location}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#0c291e]">
            View Project <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
