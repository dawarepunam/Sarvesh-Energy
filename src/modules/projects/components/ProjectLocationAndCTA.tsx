import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { ProjectItem } from "../types/project.types";
import styles from "../styles/Projects.module.css";

export function ProjectLocation({ project }: { project: ProjectItem }) {
  return (
    <section className="border-t border-[#e2ded3] py-12">
      <div className={styles.inner}>
        <div className="flex flex-col justify-between gap-6 rounded-xl border border-[#e2ded3] bg-[#f2f0ea] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#277957] uppercase">
              Site Location
            </p>
            <h2 className="mt-1 flex items-center gap-2 font-display text-xl font-semibold text-[#0f1412]">
              <MapPin className="h-5 w-5 text-[#277957]" />
              <span>
                {project.location}
                {project.stateRegion ? `, ${project.stateRegion}` : ""}
              </span>
            </h2>
          </div>

          {project.latitude != null && project.longitude != null ? (
            <p className="font-mono text-xs text-[#5c6b64]">
              Coordinates: {project.latitude.toFixed(4)}, {project.longitude.toFixed(4)}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function ProjectCTA({ project }: { project?: ProjectItem | null }) {
  const enquiryHref = project
    ? `/contact?project=${encodeURIComponent(project.documentId)}&projectTitle=${encodeURIComponent(
        project.title
      )}&category=Project%20Enquiry#enquiry-form`
    : "/contact?category=Project%20Enquiry#enquiry-form";

  return (
    <section className="pb-16">
      <div className={styles.inner}>
        <div className="rounded-2xl bg-[#0c291e] p-8 text-[#faf9f6] sm:p-12">
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#e1ba68] uppercase">
            Project Partnerships &amp; Power Offtake
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
            {project
              ? `Enquire About ${project.title}`
              : "Discuss Project Development or Offtake"}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[#faf9f6]/80 sm:text-base">
            Connect directly with Sarvesh Energy&apos;s project development and commercial team.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href={enquiryHref}
              className="inline-flex items-center gap-2 rounded-lg bg-[#c89738] px-6 py-3 text-sm font-semibold text-[#061610] transition hover:bg-[#e1ba68]"
            >
              <span>Enquire Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-[#faf9f6] transition hover:border-[#e1ba68]"
            >
              Back to All Projects
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
