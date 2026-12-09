"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProjectGalleryItem, ProjectSpecification } from "../types/project.types";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Projects.module.css";

export function ProjectSpecifications({
  specifications,
}: {
  specifications?: ProjectSpecification[] | null;
}) {
  if (!specifications || specifications.length === 0) return null;

  return (
    <section className="bg-[#f1f5ef] py-14">
      <div className={styles.inner}>
        <h2 className="font-display text-3xl font-semibold text-[#08291a]">
          Technical Specifications
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {specifications.map((spec, idx) => (
            <div
              key={`${spec.label}-${idx}`}
              className="rounded-xl border border-[#dce5d8] bg-[#ffffff] p-5 shadow-xs"
            >
              <p className="text-xs font-medium tracking-wide text-[#6b6d69] uppercase">
                {spec.label}
              </p>
              <p className="mt-2 font-mono text-xl font-bold text-[#08291a]">
                {spec.value}
                {spec.unit ? (
                  <span className="ml-1 text-sm font-medium text-[#558b2f]">
                    {spec.unit}
                  </span>
                ) : null}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectGallery({
  gallery,
  projectTitle,
}: {
  gallery?: ProjectGalleryItem[] | null;
  projectTitle: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight" && gallery) {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % gallery.length
        );
      }
      if (event.key === "ArrowLeft" && gallery) {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + gallery.length) % gallery.length
        );
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, gallery]);

  if (!gallery || gallery.length === 0) return null;

  return (
    <section className="py-14">
      <div className={styles.inner}>
        <h2 className="font-display text-2xl font-bold text-[#0f1412]">
          Site &amp; Engineering Gallery
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, idx) => (
            <figure
              key={`${item.caption || projectTitle}-${idx}`}
              className="overflow-hidden rounded-xl border border-[#e2ded3] bg-[#ffffff] shadow-xs"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-[#0c291e] text-left"
              >
                <StrapiImage
                  media={item.image}
                  fallbackAlt={item.altText || item.caption || projectTitle}
                  preferredSize="medium"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </button>
              {item.caption ? (
                <figcaption className="p-3.5 text-xs text-[#33403a]">
                  {item.caption}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      </div>

      {activeIndex !== null && gallery[activeIndex] ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => setActiveIndex(null)}
            className="absolute right-5 top-5 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          {gallery.length > 1 ? (
            <button
              type="button"
              aria-label="Previous image"
              onClick={() =>
                setActiveIndex((activeIndex - 1 + gallery.length) % gallery.length)
              }
              className="mr-3 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          ) : null}

          <div className="relative aspect-[16/10] w-full max-w-4xl overflow-hidden rounded-2xl bg-[#0c291e]">
            <StrapiImage
              media={gallery[activeIndex].image}
              fallbackAlt={
                gallery[activeIndex].altText ||
                gallery[activeIndex].caption ||
                projectTitle
              }
              preferredSize="large"
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          {gallery.length > 1 ? (
            <button
              type="button"
              aria-label="Next image"
              onClick={() => setActiveIndex((activeIndex + 1) % gallery.length)}
              className="ml-3 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
