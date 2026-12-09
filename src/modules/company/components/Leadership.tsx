"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, User, X } from "lucide-react";
import type { LeaderItem } from "../types/company.types";
import { Reveal } from "@/components/ui/Reveal";
import { RichTextBlocks } from "@/components/ui/RichTextBlocks";
import { StrapiImage } from "@/components/ui/StrapiImage";
import { StatePanel } from "@/components/ui/StatePanel";
import styles from "../styles/Company.module.css";

export function Leadership({
  eyebrow,
  title,
  description,
  leaders,
}: {
  eyebrow?: string | null;
  title?: string | null;
  description?: string | null;
  leaders?: LeaderItem[] | null;
}) {
  const [selectedLeader, setSelectedLeader] = useState<LeaderItem | null>(null);

  const sortedLeaders = [...(leaders ?? [])].sort(
    (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
  );

  return (
    <section id="leadership" className={styles.sectionMuted}>
      <div className={styles.inner}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#f26722] uppercase">
              {eyebrow || "Leadership"}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0f172a]">
              {title || "Executive Leadership"}
            </h2>
            {description ? (
              <p className="mt-3 text-base text-[#334155]">{description}</p>
            ) : null}
          </Reveal>

          <Link
            href="/contact"
            className="btn-solar-gradient inline-flex items-center gap-2 self-start rounded-lg px-5 py-3 text-sm font-semibold"
          >
            <span>Connect with Our Team</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {sortedLeaders.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sortedLeaders.map((leader, idx) => (
              <Reveal key={`${leader.fullName}-${idx}`} delay={idx * 0.05}>
                <article className={`${styles.leaderCard} flex h-full flex-col`}>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#070b14] via-[#0b1120] to-[#131c31]">
                    {leader.photo ? (
                      <StrapiImage
                        media={leader.photo}
                        fallbackAlt={leader.fullName}
                        preferredSize="medium"
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 hover:scale-105"
                      />
                    ) : (
                      <div className="bg-luxury-pattern flex h-full w-full flex-col items-center justify-center p-6">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#e1ba68]/50 bg-[#070b14]/80 shadow-[0_0_30px_rgba(242,103,34,0.2)]">
                          <span className="font-display text-2xl font-bold tracking-wider text-[#e1ba68]">
                            {leader.fullName
                              .split(" ")
                              .filter(Boolean)
                              .slice(0, 2)
                              .map((part) => part[0]?.toUpperCase())
                              .join("")}
                          </span>
                        </div>
                        <span className="mt-3 font-mono text-[10px] tracking-[0.2em] text-[#e1ba68]/70 uppercase">
                          Executive Board
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-semibold text-[#0f172a]">
                      {leader.fullName}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#f26722]">
                      {leader.designation}
                    </p>
                    {leader.department ? (
                      <p className="mt-0.5 text-xs text-[#64748b]">{leader.department}</p>
                    ) : null}
                    {leader.shortBio ? (
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-[#334155]">
                        {leader.shortBio}
                      </p>
                    ) : null}
                    <div className="mt-5 flex items-center justify-between border-t border-[#e2e8f0] pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedLeader(leader)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1120] transition hover:text-[#f26722]"
                      >
                        <span>View Profile</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      {leader.linkedinUrl ? (
                        <a
                          href={leader.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${leader.fullName} LinkedIn`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#5c6b64] hover:text-[#0c291e]"
                        >
                          LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10">
            <StatePanel
              variant="empty"
              title="Leadership Profiles Managed in Strapi"
              description="Verified leadership profiles added to the Company Single Type in Strapi will automatically appear here."
              actionLabel="Contact Sarvesh Energy"
              actionHref="/contact"
            />
          </div>
        )}
      </div>

      {selectedLeader ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="leader-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
        >
          <div className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#faf9f6] p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              aria-label="Close leadership profile"
              onClick={() => setSelectedLeader(null)}
              className="absolute right-5 top-5 rounded-lg bg-[#f2f0ea] p-2 text-[#0f1412] hover:bg-[#e2ded3]"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#277957] uppercase">
              Leadership Profile
            </p>
            <h3
              id="leader-modal-title"
              className="mt-2 font-display text-2xl font-bold text-[#0f1412]"
            >
              {selectedLeader.fullName}
            </h3>
            <p className="mt-1 text-sm font-semibold text-[#277957]">
              {selectedLeader.designation}
            </p>
            {selectedLeader.credentials ? (
              <p className="mt-2 text-xs font-medium text-[#5c6b64]">
                {selectedLeader.credentials}
              </p>
            ) : null}

            <div className="mt-5 space-y-4 border-t border-[#e2ded3] pt-5">
              {selectedLeader.shortBio ? (
                <p className="text-base font-medium text-[#0f1412]">
                  {selectedLeader.shortBio}
                </p>
              ) : null}
              <RichTextBlocks content={selectedLeader.fullBio} />
            </div>

            <div className="mt-7 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedLeader(null)}
                className="rounded-lg border border-[#e2ded3] px-4 py-2 text-sm font-medium text-[#33403a]"
              >
                Close
              </button>
              <Link
                href="/contact"
                onClick={() => setSelectedLeader(null)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0c291e] px-5 py-2 text-sm font-semibold text-[#faf9f6]"
              >
                <span>Contact Office</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
