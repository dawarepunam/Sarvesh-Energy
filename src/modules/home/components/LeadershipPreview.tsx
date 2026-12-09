"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import type { ShowcaseSectionData } from "@/types/strapi";
import { Reveal } from "@/components/ui/Reveal";
import styles from "../styles/Home.module.css";

interface DirectorProfile {
  name: string;
  initials: string;
  role: string;
  group: string;
  summary: string;
  focusAreas: string[];
}

const VERIFIED_DIRECTORS: DirectorProfile[] = [
  {
    name: "Chandrakant Ramchandra Sanglikar",
    initials: "CS",
    role: "Director",
    group: "CRS Group Leadership",
    summary:
      "Provides strategic guidance rooted in CRS Group's diversified track record across infrastructure, real estate, manufacturing, education and enterprise development.",
    focusAreas: [
      "Corporate governance & long-term capital allocation",
      "CRS Group strategic oversight & institutional trust",
      "Stakeholder & regulatory alignment",
    ],
  },
  {
    name: "Apoorva Chandrakant Sanglikar",
    initials: "AS",
    role: "Director",
    group: "Engineering & Project Delivery",
    summary:
      "Drives project development, utility-scale solar and wind evaluation, institutional partnerships and structured enterprise governance.",
    focusAreas: [
      "Utility-scale solar & wind project development",
      "Five-stage milestone delivery & technical diligence",
      "Strategic partnerships & capacity expansion",
    ],
  },
];

export function LeadershipPreview({ data }: { data?: ShowcaseSectionData | null }) {
  const [selected, setSelected] = useState<DirectorProfile | null>(null);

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

  if (!data) return null;

  return (
    <>
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal className="max-w-2xl">
              {data.eyebrow ? <p className={styles.eyebrow}>{data.eyebrow}</p> : null}
              <h2 className={styles.sectionHeading}>{data.title}</h2>
              {data.description ? (
                <p className="mt-3 text-base leading-relaxed text-[#464844]">
                  {data.description}
                </p>
              ) : null}
            </Reveal>

            <Link
              href={data.cta?.href || "/company#leadership"}
              className="inline-flex items-center gap-2 self-start rounded-md bg-[#08291a] px-5 py-3 text-sm font-semibold text-[#f9faf8] transition hover:bg-[#8bc34a] hover:text-[#08291a]"
            >
              <span>{data.cta?.label || "Meet Leadership"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {VERIFIED_DIRECTORS.map((director, idx) => (
              <Reveal key={director.name} delay={idx * 0.06}>
                <button
                  type="button"
                  onClick={() => setSelected(director)}
                  className={`${styles.cardSurface} group flex h-full w-full flex-col justify-between p-6 text-left sm:p-8`}
                >
                  <div>
                    <div className="flex items-start gap-5">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#8bc34a]/50 bg-[#08291a] font-display text-2xl font-semibold text-[#a5d66b]">
                        {director.initials}
                      </div>
                      <div>
                        <p className="font-mono text-[11px] font-semibold tracking-wider text-[#558b2f] uppercase">
                          {director.role} · {director.group}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-semibold text-[#08291a] group-hover:text-[#558b2f]">
                          {director.name}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-[#464844]">
                      {director.summary}
                    </p>
                  </div>
                  <div className="mt-6 w-full border-t border-[#dce5d8] pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#08291a] group-hover:text-[#558b2f]">
                      <span>View Full Director Profile</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Slide-Over Director Profile Sidebar */}
      {selected ? (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#08291a]/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={selected.name}
          onClick={() => setSelected(null)}
        >
          <aside
            className="relative flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-[#8bc34a]/30 bg-[#f9faf8] text-[#08291a] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#0d3b26] bg-[#08291a] px-6 py-4 text-[#f9faf8]">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#8bc34a] uppercase">
                  {selected.role} · {selected.group}
                </p>
                <h2 className="mt-0.5 font-display text-2xl font-semibold">
                  {selected.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close director profile"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#f9faf8]/20 text-[#f9faf8] transition hover:border-[#8bc34a] hover:text-[#8bc34a]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div className="flex items-center gap-5 rounded-xl border border-[#dce5d8] bg-[#f1f5ef] p-5">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-[#8bc34a]/50 bg-[#08291a] font-display text-3xl font-semibold text-[#a5d66b]">
                  {selected.initials}
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold tracking-wider text-[#558b2f] uppercase">
                    Board of Directors
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-[#08291a]">
                    Sarvesh Energy Private Ltd.
                  </p>
                </div>
              </div>

              <div>
                <p className="font-mono text-xs font-semibold tracking-wider text-[#558b2f] uppercase">
                  Executive Overview
                </p>
                <p className="mt-2 text-base leading-relaxed text-[#2a2c2a]">
                  {selected.summary}
                </p>
              </div>

              <div className="rounded-xl border border-[#dce5d8] bg-[#ffffff] p-5">
                <p className="font-mono text-xs font-semibold tracking-wider text-[#558b2f] uppercase">
                  Key Governance &amp; Focus Areas
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-[#464844]">
                  {selected.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8bc34a]" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-[#dce5d8] pt-5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#08291a] px-5 py-3 text-sm font-semibold text-[#f9faf8] transition hover:bg-[#8bc34a] hover:text-[#08291a]"
                >
                  <span>Connect with Our Team</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/company#leadership"
                  className="inline-flex items-center rounded-md border border-[#dce5d8] bg-[#ffffff] px-5 py-3 text-sm font-semibold text-[#08291a] transition hover:border-[#8bc34a]"
                >
                  About Company
                </Link>
              </div>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
