"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import type { TechnologyItem } from "../types/technology.types";
import { StrapiImage } from "@/components/ui/StrapiImage";
import { StatePanel } from "@/components/ui/StatePanel";
import styles from "../styles/Technology.module.css";

export function TechnologyCard({
  item,
  onSelect,
}: {
  item: TechnologyItem;
  onSelect?: (item: TechnologyItem) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(item)}
      className={`${styles.card} group flex h-full w-full flex-col text-left`}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1b1d1b]">
        <StrapiImage
          media={item.coverImage}
          fallbackAlt={item.title}
          preferredSize="medium"
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded border border-[#c8a45d]/40 bg-[#121312]/88 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#e2c88c]">
          {item.deploymentStatus}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <span className="font-mono text-[10px] font-semibold tracking-wider text-[#9a7b3e] uppercase">
          {item.category}
        </span>
        <h2 className="mt-1.5 font-display text-xl font-semibold text-[#121312] group-hover:text-[#9a7b3e]">
          {item.title}
        </h2>
        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-[#464844]">
          {item.summary}
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 border-t border-[#e4dec9] pt-3 text-xs font-semibold text-[#121312] group-hover:text-[#9a7b3e]">
          <span>View Details</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </button>
  );
}

export function TechnologyGrid({
  items,
  isError,
  errorMessage,
}: {
  items: TechnologyItem[];
  isError?: boolean;
  errorMessage?: string | null;
}) {
  const [selected, setSelected] = useState<TechnologyItem | null>(null);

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

  if (isError) {
    return (
      <section className="py-16">
        <div className={styles.inner}>
          <StatePanel
            variant="error"
            title="Unable to Load Technologies"
            description={errorMessage || "Please verify the Strapi API connection."}
          />
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="py-14">
        <div className={styles.inner}>
          {items.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((item) => (
                <TechnologyCard
                  key={item.documentId}
                  item={item}
                  onSelect={setSelected}
                />
              ))}
            </div>
          ) : (
            <StatePanel
              variant="empty"
              title="Technology Catalog"
              description="No technology entries are currently published."
            />
          )}
        </div>
      </section>

      {/* Slide-Over Technical Details Sidebar */}
      {selected ? (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#121312]/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <aside
            className="relative flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[#c8a45d]/30 bg-[#faf8f3] text-[#121312] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#e4dec9] bg-[#121312] px-6 py-4 text-[#faf8f3]">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#c8a45d] uppercase">
                  {selected.category} · {selected.deploymentStatus}
                </p>
                <h2 className="mt-0.5 font-display text-2xl font-semibold">
                  {selected.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close technology details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#faf8f3]/20 text-[#faf8f3] transition hover:border-[#c8a45d] hover:text-[#c8a45d]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#e4dec9] bg-[#1b1d1b]">
                <StrapiImage
                  media={selected.coverImage}
                  fallbackAlt={selected.title}
                  preferredSize="large"
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover"
                />
              </div>

              <div>
                <p className="font-mono text-xs font-semibold tracking-wider text-[#9a7b3e] uppercase">
                  Technical Overview
                </p>
                <p className="mt-2 text-base leading-relaxed text-[#2a2c2a]">
                  {selected.description || selected.summary}
                </p>
              </div>

              {selected.features && selected.features.length > 0 ? (
                <div className="rounded-xl border border-[#e4dec9] bg-[#ffffff] p-5">
                  <p className="font-mono text-xs font-semibold tracking-wider text-[#9a7b3e] uppercase">
                    Key Specifications
                  </p>
                  <div className="mt-3 space-y-3">
                    {selected.features.map((feat, idx) => (
                      <div
                        key={`${feat.title}-${idx}`}
                        className="border-b border-[#e4dec9] pb-3 last:border-b-0 last:pb-0"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#121312]">
                            {feat.title}
                          </span>
                          {feat.metric ? (
                            <span className="rounded bg-[#f2ede4] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#9a7b3e]">
                              {feat.metric}
                            </span>
                          ) : null}
                        </div>
                        {feat.description ? (
                          <p className="mt-1 text-sm text-[#464844]">
                            {feat.description}
                          </p>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {selected.benefits && selected.benefits.length > 0 ? (
                <div className="rounded-xl border border-[#e4dec9] bg-[#f2ede4]/70 p-5">
                  <p className="font-mono text-xs font-semibold tracking-wider text-[#9a7b3e] uppercase">
                    Operational &amp; Yield Benefits
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {selected.benefits.map((b, idx) => (
                      <li
                        key={`${b.title}-${idx}`}
                        className="flex items-start gap-2.5 text-sm text-[#2a2c2a]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a7b3e]" />
                        <div>
                          <span className="font-semibold text-[#121312]">
                            {b.title}:{" "}
                          </span>
                          <span>{b.description}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="flex flex-wrap gap-3 border-t border-[#e4dec9] pt-5">
                <Link
                  href="/contact?category=Technology%20%26%20Engineering#enquiry-form"
                  className="inline-flex items-center gap-2 rounded-md bg-[#121312] px-5 py-3 text-sm font-semibold text-[#faf8f3] transition hover:bg-[#c8a45d] hover:text-[#121312]"
                >
                  <span>Enquire on This Technology</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/technology/${selected.slug}`}
                  className="inline-flex items-center rounded-md border border-[#e4dec9] bg-[#ffffff] px-5 py-3 text-sm font-semibold text-[#121312] transition hover:border-[#c8a45d]"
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
