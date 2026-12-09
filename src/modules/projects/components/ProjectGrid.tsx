"use client";

import { useMemo, useState } from "react";
import { LayoutGrid, List } from "lucide-react";
import type { ProjectItem } from "../types/project.types";
import { StatePanel } from "@/components/ui/StatePanel";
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
                  ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                  : "grid gap-5 md:grid-cols-1"
              }
            >
              {filteredProjects.map((project) => (
                <ProjectCard key={project.documentId} project={project} />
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
    </>
  );
}
