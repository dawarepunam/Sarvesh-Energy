"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, LayoutGrid, List, MapPin, X } from "lucide-react";
import type { ProjectItem } from "../types/project.types";
import { StatePanel } from "@/components/ui/StatePanel";
import { StrapiImage } from "@/components/ui/StrapiImage";
import { ProjectCard } from "./ProjectCard";
import { ProjectFilters, type ProjectFilterValues } from "./ProjectFilters";
import styles from "../styles/Projects.module.css";

const INITIAL_FILTERS: ProjectFilterValues = {
  type: "",
  location: "",
  status: "",
  search: "",
};

export function ProjectGrid({
  projects,
  isError,
  errorMessage,
}: {
  projects: ProjectItem[];
  isError?: boolean;
  errorMessage?: string | null;
}) {
  const [filters, setFilters] = useState<ProjectFilterValues>(INITIAL_FILTERS);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  const types = useMemo(
    () => Array.from(new Set(projects.map((p) => p.projectType))).sort(),
    [projects]
  );
  const locations = useMemo(
    () => Array.from(new Set(projects.map((p) => p.location))).sort(),
    [projects]
  );
  const statuses = useMemo(
    () => Array.from(new Set(projects.map((p) => p.projectStatus))).sort(),
    [projects]
  );

  const filteredProjects = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    return projects.filter((project) => {
      if (filters.type && project.projectType !== filters.type) return false;
      if (filters.location && project.location !== filters.location) return false;
      if (filters.status && project.projectStatus !== filters.status) return false;
      if (q) {
        const haystack = `${project.title} ${project.location} ${project.stateRegion || ""} ${project.summary}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [projects, filters]);

  if (isError) {
    return (
      <section className="py-16">
        <div className={styles.inner}>
          <StatePanel
            variant="error"
            title="Unable to Load Projects"
            description={errorMessage || "Please verify the Strapi API connection."}
          />
        </div>
      </section>
    );
  }

  return (
    <>
      <ProjectFilters
        values={filters}
        types={types}
        locations={locations}
        statuses={statuses}
        onChange={setFilters}
        onClear={() => setFilters(INITIAL_FILTERS)}
        resultCount={filteredProjects.length}
      />

      <section className="py-12 sm:py-14">
        <div className={styles.inner}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#33403a]">
              Showing{" "}
              <span className="font-mono font-semibold text-[#0c291e]">
                {filteredProjects.length}
              </span>{" "}
              of {projects.length} projects
            </p>

            <div className="inline-flex rounded-lg border border-[#e2ded3] bg-[#f2f0ea] p-1">
              <button
                type="button"
                aria-label="Grid view"
                onClick={() => setViewMode("grid")}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  viewMode === "grid"
                    ? "bg-[#0c291e] text-[#faf9f6]"
                    : "text-[#33403a] hover:text-[#0f1412]"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Grid</span>
              </button>
              <button
                type="button"
                aria-label="List view"
                onClick={() => setViewMode("list")}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  viewMode === "list"
                    ? "bg-[#0c291e] text-[#faf9f6]"
                    : "text-[#33403a] hover:text-[#0f1412]"
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>List</span>
              </button>
            </div>
          </div>

          {filteredProjects.length > 0 ? (
            <div
              className={
                viewMode === "grid"
                  ? "grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
                  : "grid gap-5 md:grid-cols-1"
              }
            >
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.documentId}
                  project={project}
                  onSelect={setSelected}
                />
              ))}
            </div>
          ) : (
            <StatePanel
              variant="empty"
              title="No Matching Projects Found"
              description={
                projects.length === 0
                  ? "Published projects managed in Strapi will appear here."
                  : "Try clearing one or more filters to view all available projects."
              }
            />
          )}
        </div>
      </section>

      {/* Slide-Over Project Details Sidebar */}
      {selected ? (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#08291a]/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <aside
            className="relative flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[#8bc34a]/30 bg-[#f9faf8] text-[#08291a] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#dce5d8] bg-[#08291a] px-6 py-4 text-[#f9faf8]">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#8bc34a] uppercase">
                  {selected.projectType} · {selected.projectStatus}
                </p>
                <h2 className="mt-0.5 font-display text-2xl font-semibold">
                  {selected.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#f9faf8]/20 text-[#f9faf8] transition hover:border-[#8bc34a] hover:text-[#8bc34a]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#dce5d8] bg-[#0d3b26]">
                <StrapiImage
                  media={selected.heroImage}
                  fallbackAlt={selected.title}
                  preferredSize="large"
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#dce5d8] bg-[#f1f5ef]/70 px-4 py-3 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#464844]">
                  <MapPin className="h-3.5 w-3.5 text-[#558b2f]" />
                  {selected.location}
                  {selected.stateRegion ? `, ${selected.stateRegion}` : ""}
                </span>
                <span className="font-mono font-semibold text-[#08291a]">
                  {selected.capacityLabel}
                </span>
              </div>

              <div>
                <p className="font-mono text-xs font-semibold tracking-wider text-[#558b2f] uppercase">
                  Project Overview
                </p>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#2a2c2a]">
                  {selected.description || selected.summary}
                </p>
              </div>

              {selected.specifications && selected.specifications.length > 0 ? (
                <div className="rounded-xl border border-[#dce5d8] bg-[#ffffff] p-5">
                  <p className="font-mono text-xs font-semibold tracking-wider text-[#558b2f] uppercase">
                    Key Specifications
                  </p>
                  <div className="mt-3 space-y-2.5">
                    {selected.specifications.map((spec, idx) => (
                      <div
                        key={`${spec.label}-${idx}`}
                        className="flex items-center justify-between gap-4 border-b border-[#dce5d8] pb-2.5 text-sm last:border-b-0 last:pb-0"
                      >
                        <span className="text-[#464844]">{spec.label}</span>
                        <span className="font-mono font-semibold text-[#08291a]">
                          {spec.value}
                          {spec.unit ? ` ${spec.unit}` : ""}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="flex flex-wrap gap-3 border-t border-[#dce5d8] pt-5">
                <Link
                  href={`/contact?project=${encodeURIComponent(selected.documentId)}&projectTitle=${encodeURIComponent(selected.title)}&category=Project%20Enquiry#enquiry-form`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#08291a] px-5 py-3 text-sm font-semibold text-[#f9faf8] transition hover:bg-[#8bc34a] hover:text-[#08291a]"
                >
                  <span>Enquire About Project</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/projects/${selected.slug}`}
                  className="inline-flex items-center rounded-md border border-[#dce5d8] bg-[#ffffff] px-5 py-3 text-sm font-semibold text-[#08291a] transition hover:border-[#8bc34a]"
                >
                  Open Full Page
                </Link>
              </div>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
