import type { ProjectItem } from "../types/project.types";
import { RichTextBlocks } from "@/components/ui/RichTextBlocks";
import { StrapiImage } from "@/components/ui/StrapiImage";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import styles from "../styles/Projects.module.css";

export function ProjectDetails({ project }: { project: ProjectItem }) {
  return (
    <section className="py-12">
      <div className={styles.inner}>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#0c291e]">
              <StrapiImage
                media={project.heroImage}
                fallbackAlt={project.title}
                preferredSize="large"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>

            <div className="mt-8">
              <h2 className="font-display text-2xl font-bold text-[#0f1412]">
                Project Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#33403a]">
                {project.summary}
              </p>
              <div className="mt-4">
                <RichTextBlocks content={project.description} />
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-[#e2ded3] bg-[#f2f0ea] p-6">
              <h3 className="font-display text-lg font-semibold text-[#0f1412]">
                Key Project Snapshot
              </h3>
              <dl className="mt-4 divide-y divide-[#e2ded3] text-sm">
                <div className="flex justify-between py-3">
                  <dt className="text-[#5c6b64]">Project Type</dt>
                  <dd className="font-semibold text-[#0f1412]">{project.projectType}</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[#5c6b64]">Capacity</dt>
                  <dd className="font-mono font-semibold text-[#0c291e]">
                    {project.capacityLabel}
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[#5c6b64]">Status</dt>
                  <dd className="font-semibold text-[#277957]">{project.projectStatus}</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[#5c6b64]">Location</dt>
                  <dd className="font-semibold text-[#0f1412]">{project.location}</dd>
                </div>
                {project.stateRegion ? (
                  <div className="flex justify-between py-3">
                    <dt className="text-[#5c6b64]">State / Region</dt>
                    <dd className="font-semibold text-[#0f1412]">{project.stateRegion}</dd>
                  </div>
                ) : null}
              </dl>
            </div>

            {project.highlights && project.highlights.length > 0 ? (
              <div className="space-y-3">
                {project.highlights.map((item, idx) => (
                  <div
                    key={`${item.title}-${idx}`}
                    className="rounded-xl border border-[#e2ded3] bg-[#faf9f6] p-5"
                  >
                    <div className="flex items-center gap-2.5">
                      <DynamicIcon name={item.iconName} className="h-4 w-4 text-[#277957]" />
                      <h4 className="font-display text-base font-semibold text-[#0f1412]">
                        {item.title}
                      </h4>
                    </div>
                    {item.metric ? (
                      <p className="mt-1.5 font-mono text-lg font-bold text-[#0c291e]">
                        {item.metric}
                      </p>
                    ) : null}
                    <p className="mt-1 text-sm text-[#33403a]">{item.description}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </aside>
        </div>
      </div>
    </section>
  );
}
