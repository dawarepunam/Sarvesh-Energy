import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { ProjectItem } from "../types/project.types";
import styles from "../styles/Projects.module.css";

export function ProjectLocation({ project }: { project: ProjectItem }) {
  const hasCoords = project.latitude != null && project.longitude != null;
  const lat = project.latitude ?? 0;
  const lon = project.longitude ?? 0;

  return (
    <section className="border-t border-[#e4dec9] py-12">
      <div className={styles.inner}>
        <div className="overflow-hidden rounded-xl border border-[#e4dec9] bg-[#ffffff]">
          <div className="flex flex-col justify-between gap-4 bg-[#f2ede4]/70 p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#9a7b3e] uppercase">
                Site Location
              </p>
              <h2 className="mt-1 flex items-center gap-2 font-display text-2xl font-semibold text-[#121312]">
                <MapPin className="h-5 w-5 text-[#9a7b3e]" />
                <span>
                  {project.location}
                  {project.stateRegion ? `, ${project.stateRegion}` : ""}
                </span>
              </h2>
            </div>

            {hasCoords ? (
              <div className="flex flex-col items-start gap-1 sm:items-end">
                <p className="font-mono text-xs text-[#6b6d69]">
                  Coordinates: {lat.toFixed(4)}, {lon.toFixed(4)}
                </p>
                <a
                  href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=12/${lat}/${lon}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#121312] hover:text-[#9a7b3e]"
                >
                  Open in Map View
                </a>
              </div>
            ) : null}
          </div>

          {hasCoords ? (
            <iframe
              title={`${project.title} Location Map`}
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${lon - 0.08}%2C${lat - 0.05}%2C${lon + 0.08}%2C${lat + 0.05}&layer=mapnik&marker=${lat}%2C${lon}`}
              className="h-64 w-full border-0"
              loading="lazy"
            />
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
        <div className="rounded-xl border border-[#c8a45d]/30 bg-[#121312] p-8 text-[#faf8f3] sm:p-12">
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#c8a45d] uppercase">
            Project Partnerships &amp; Power Offtake
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            {project
              ? `Enquire About ${project.title}`
              : "Discuss Project Development or Offtake"}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[#faf8f3]/80 sm:text-base">
            Connect directly with Sarvesh Energy&apos;s project development and commercial team.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href={enquiryHref}
              className="inline-flex items-center gap-2 rounded-md bg-[#c8a45d] px-6 py-3 text-sm font-semibold text-[#121312] transition hover:bg-[#e2c88c]"
            >
              <span>Enquire Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center rounded-md border border-[#faf8f3]/30 px-6 py-3 text-sm font-semibold text-[#faf8f3] transition hover:border-[#c8a45d] hover:text-[#e2c88c]"
            >
              Back to All Projects
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
