import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { ProjectItem } from "../types/project.types";
import styles from "../styles/Projects.module.css";

export function ProjectLocation({ project }: { project: ProjectItem }) {
  const hasCoords = project.latitude != null && project.longitude != null;
  const lat = project.latitude ?? 0;
  const lon = project.longitude ?? 0;

  return (
    <section className="border-t border-[#dce5d8] py-12">
      <div className={styles.inner}>
        <div className="overflow-hidden rounded-xl border border-[#dce5d8] bg-[#ffffff]">
          <div className="flex flex-col justify-between gap-4 bg-[#f1f5ef]/70 p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#558b2f] uppercase">
                Site Location
              </p>
              <h2 className="mt-1 flex items-center gap-2 font-display text-2xl font-semibold text-[#08291a]">
                <MapPin className="h-5 w-5 text-[#558b2f]" />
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
                  className="text-xs font-semibold text-[#08291a] hover:text-[#558b2f]"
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
        <div className="rounded-xl border border-[#8bc34a]/30 bg-[#08291a] p-8 text-[#f9faf8] sm:p-12">
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#8bc34a] uppercase">
            Project Partnerships &amp; Power Offtake
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            {project
              ? `Enquire About ${project.title}`
              : "Discuss Project Development or Offtake"}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[#f9faf8]/80 sm:text-base">
            Connect directly with Sarvesh Energy&apos;s project development and commercial team.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href={enquiryHref}
              className="inline-flex items-center gap-2 rounded-md bg-[#8bc34a] px-6 py-3 text-sm font-semibold text-[#08291a] transition hover:bg-[#a5d66b]"
            >
              <span>Enquire Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center rounded-md border border-[#f9faf8]/30 px-6 py-3 text-sm font-semibold text-[#f9faf8] transition hover:border-[#8bc34a] hover:text-[#a5d66b]"
            >
              Back to All Projects
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
