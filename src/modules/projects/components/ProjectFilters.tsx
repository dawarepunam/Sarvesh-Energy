"use client";

import { RotateCcw, Search } from "lucide-react";
import styles from "../styles/Projects.module.css";

export interface ProjectFilterValues {
  type: string;
  location: string;
  status: string;
  search: string;
}

export function ProjectFilters({
  values,
  types,
  locations,
  statuses,
  onChange,
  onClear,
  resultCount,
}: {
  values: ProjectFilterValues;
  types: string[];
  locations: string[];
  statuses: string[];
  onChange: (next: ProjectFilterValues) => void;
  onClear: () => void;
  resultCount: number;
}) {
  const hasFilters = Boolean(
    values.type || values.location || values.status || values.search.trim()
  );

  return (
    <section className={styles.filterBar} aria-label="Project Filters">
      <div className={styles.inner}>
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-4">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5c6b64]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={values.search}
              onChange={(e) => onChange({ ...values, search: e.target.value })}
              placeholder="Search projects by title, location..."
              aria-label="Search projects"
              className="w-full rounded-lg border border-[#e2ded3] bg-[#faf9f6] py-2.5 pl-10 pr-3 text-sm text-[#0f1412] placeholder:text-[#5c6b64]"
            />
          </div>

          <div className="md:col-span-2">
            <select
              value={values.type}
              onChange={(e) => onChange({ ...values, type: e.target.value })}
              aria-label="Filter by project type"
              className="w-full rounded-lg border border-[#e2ded3] bg-[#faf9f6] px-3 py-2.5 text-sm text-[#0f1412]"
            >
              <option value="">All Types</option>
              {types.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={values.location}
              onChange={(e) => onChange({ ...values, location: e.target.value })}
              aria-label="Filter by location"
              className="w-full rounded-lg border border-[#e2ded3] bg-[#faf9f6] px-3 py-2.5 text-sm text-[#0f1412]"
            >
              <option value="">All Locations</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={values.status}
              onChange={(e) => onChange({ ...values, status: e.target.value })}
              aria-label="Filter by project status"
              className="w-full rounded-lg border border-[#e2ded3] bg-[#faf9f6] px-3 py-2.5 text-sm text-[#0f1412]"
            >
              <option value="">All Statuses</option>
              {statuses.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-end md:col-span-1">
            {hasFilters ? (
              <button
                type="button"
                onClick={onClear}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#0c291e] px-3 py-2.5 text-xs font-semibold text-[#0c291e] transition hover:bg-[#0c291e] hover:text-[#faf9f6]"
                title="Clear all filters"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Clear</span>
              </button>
            ) : (
              <span className="text-xs font-medium text-[#5c6b64]">
                {resultCount} {resultCount === 1 ? "project" : "projects"}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
