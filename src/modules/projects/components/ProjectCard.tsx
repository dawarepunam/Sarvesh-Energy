"use client";

import { ArrowRight, MapPin } from "lucide-react";
import type { ProjectItem } from "../types/project.types";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Projects.module.css";

export function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect?: (project: ProjectItem) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(project)}
      className={`${styles.card} group flex h-full w-full flex-col text-left`}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1b1d1b]">
        <StrapiImage
          media={project.heroImage}
          fallbackAlt={project.title}
          preferredSize="medium"
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded border border-[#c8a45d]/40 bg-[#121312]/88 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#e2c88c]">
          {project.projectStatus}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
          <span className="font-mono text-[#9a7b3e] uppercase">{project.projectType}</span>
          <span className="font-mono text-[#121312]">{project.capacityLabel}</span>
        </div>

        <h2 className="mt-1.5 font-display text-xl font-semibold text-[#121312] group-hover:text-[#9a7b3e]">
          {project.title}
        </h2>

        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-[#464844]">
          {project.summary}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-[#e4dec9] pt-3 text-xs text-[#6b6d69]">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#9a7b3e]" />
            <span className="truncate">{project.location}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#121312] group-hover:text-[#9a7b3e]">
            Details <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </button>
  );
}
