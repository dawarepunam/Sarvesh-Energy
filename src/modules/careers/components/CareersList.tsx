"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Calendar, MapPin } from "lucide-react";
import {
  Breadcrumbs,
  type BreadcrumbItem,
} from "@/modules/layout/components/Breadcrumbs";
import { StatePanel } from "@/components/ui/StatePanel";
import { formatDate } from "@/utils/format";
import type { JobItem } from "../types/careers.types";
import styles from "../styles/Careers.module.css";

export function CareersHero({
  title = "Careers at Sarvesh Energy",
  subtitle = "Join engineering, project development, and operations specialists building utility-scale renewable energy assets.",
  breadcrumbs = [{ label: "Careers" }],
}: {
  title?: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
}) {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <Breadcrumbs items={breadcrumbs} light />
        <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#a5d66b] uppercase">
          Open Opportunities
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold text-[#faf9f6] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base text-[#faf9f6]/80 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

export function JobCard({ job }: { job: JobItem }) {
  return (
    <Link href={`/careers/${job.slug}`} className={`${styles.card} flex flex-col justify-between`}>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#277957] uppercase">{job.department}</span>
          <span className="rounded bg-[#f2f0ea] px-2.5 py-0.5 font-medium text-[#0c291e]">
            {job.employmentType}
          </span>
        </div>

        <h2 className="mt-2.5 font-display text-xl font-semibold text-[#0f1412]">
          {job.title}
        </h2>
        <p className="mt-2 line-clamp-3 text-sm text-[#33403a]">{job.summary}</p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#e2ded3] pt-3.5 text-xs text-[#5c6b64]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-[#277957]" />
            {job.location}
          </span>
          {job.applicationDeadline ? (
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-[#277957]" />
              Apply by {formatDate(job.applicationDeadline)}
            </span>
          ) : null}
        </div>
        <span className="inline-flex items-center gap-1 font-semibold text-[#0c291e]">
          View &amp; Apply <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}

export function JobListing({
  jobs,
  isError,
  errorMessage,
}: {
  jobs: JobItem[];
  isError?: boolean;
  errorMessage?: string | null;
}) {
  const [department, setDepartment] = useState("");
  const [location, setLocation] = useState("");

  const departments = useMemo(
    () => Array.from(new Set(jobs.map((j) => j.department))).sort(),
    [jobs]
  );
  const locations = useMemo(
    () => Array.from(new Set(jobs.map((j) => j.location))).sort(),
    [jobs]
  );

  const filtered = useMemo(() => {
    return jobs.filter((job) => {
      if (department && job.department !== department) return false;
      if (location && job.location !== location) return false;
      return true;
    });
  }, [jobs, department, location]);

  if (isError) {
    return (
      <section className="py-16">
        <div className={styles.inner}>
          <StatePanel
            variant="error"
            title="Unable to Load Career Openings"
            description={errorMessage || "Please verify the Strapi API connection."}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="py-14">
      <div className={styles.inner}>
        {jobs.length > 0 ? (
          <div className="mb-8 flex flex-wrap items-center gap-3 rounded-xl border border-[#e2ded3] bg-[#f2f0ea] p-4">
            <Briefcase className="h-4 w-4 text-[#277957]" aria-hidden="true" />
            <select
              aria-label="Filter jobs by department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="rounded-lg border border-[#e2ded3] bg-[#faf9f6] px-3 py-2 text-sm text-[#0f1412]"
            >
              <option value="">All Departments</option>
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter jobs by location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="rounded-lg border border-[#e2ded3] bg-[#faf9f6] px-3 py-2 text-sm text-[#0f1412]"
            >
              <option value="">All Locations</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
            {(department || location) ? (
              <button
                type="button"
                onClick={() => {
                  setDepartment("");
                  setLocation("");
                }}
                className="text-xs font-semibold text-[#0c291e] underline"
              >
                Clear Filters
              </button>
            ) : null}
          </div>
        ) : null}

        {filtered.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((job) => (
              <JobCard key={job.documentId} job={job} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-[#dce5d8] bg-[#ffffff] p-8 text-center sm:p-12">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#558b2f] uppercase">
              Talent &amp; Recruitment
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#08291a]">
              No Current Active Openings
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#464844]">
              {jobs.length === 0
                ? "Sarvesh Energy Private Ltd. currently has no open job requisitions published. Professionals across renewable energy engineering, project development, and operations may share their profile for future opportunities."
                : "No openings match the selected filters."}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <a
                href="mailto:contact@sarveshenergy.in?subject=Career%20Expression%20of%20Interest"
                className="inline-flex items-center gap-2 rounded-md bg-[#08291a] px-5 py-3 text-sm font-semibold text-[#f9faf8] transition hover:bg-[#8bc34a] hover:text-[#08291a]"
              >
                <span>Share Profile via Email</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-md border border-[#dce5d8] bg-[#f9faf8] px-5 py-3 text-sm font-semibold text-[#08291a] transition hover:border-[#8bc34a]"
              >
                Corporate Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
