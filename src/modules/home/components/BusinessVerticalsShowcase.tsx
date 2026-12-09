"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { ShowcaseSectionData } from "@/types/strapi";
import type { BusinessHighlightItem } from "../types/home.types";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { Reveal } from "@/components/ui/Reveal";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Home.module.css";

const SLIDE_META = [
  {
    imageUrl: "/site-media/wind-vertical.jpg",
    href: "/business-verticals/wind-energy",
    ctaLabel: "Explore Wind Energy",
    tag: "01 · Wind Vertical",
  },
  {
    imageUrl: "/site-media/solar-vertical.jpg",
    href: "/business-verticals/solar-energy",
    ctaLabel: "Explore Solar Energy",
    tag: "02 · Solar Vertical",
  },
  {
    imageUrl: "/site-media/storage-tech.jpg",
    href: "/business-verticals/generation-capacity",
    ctaLabel: "View Generation Capacity",
    tag: "03 · Licensed & Expansion",
  },
];

export function BusinessVerticalsShowcase({
  showcase,
  cards,
}: {
  showcase?: ShowcaseSectionData | null;
  cards?: BusinessHighlightItem[] | null;
}) {
  const slides = cards ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  if (!showcase && slides.length === 0) return null;

  const current = slides[activeIndex] ?? slides[0];
  const meta = SLIDE_META[activeIndex % SLIDE_META.length];

  return (
    <section className={styles.sectionDark}>
      <div className={styles.sectionInner}>
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            {showcase?.eyebrow ? (
              <p className={styles.eyebrowLight}>{showcase.eyebrow}</p>
            ) : null}
            <h2 className="mt-2 font-display text-3xl font-bold text-[#faf9f6] sm:text-4xl">
              {showcase?.title || "Business Verticals"}
            </h2>
            {showcase?.description ? (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#faf9f6]/78">
                {showcase.description}
              </p>
            ) : null}
          </Reveal>
          <Reveal className="lg:col-span-5 lg:text-right">
            <Link
              href={showcase?.cta?.href || "/business-verticals"}
              className="inline-flex items-center gap-2 rounded-lg bg-[#c89738] px-5 py-3 text-sm font-semibold text-[#061610] transition hover:bg-[#e1ba68]"
            >
              <span>{showcase?.cta?.label || "Explore Verticals"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {current ? (
          <div
            className="mt-10 overflow-hidden rounded-2xl border border-[#e1ba68]/25 bg-[#0c291e]/75 shadow-2xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="grid lg:grid-cols-12">
              <div className="relative min-h-[280px] bg-[#061610] lg:col-span-6 lg:min-h-[380px]">
                <StrapiImage
                  media={{
                    id: activeIndex + 1,
                    url: meta.imageUrl,
                    alternativeText: current.title,
                  }}
                  fallbackAlt={current.title}
                  preferredSize="large"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-opacity duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061610]/70 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 rounded-full border border-[#e1ba68]/40 bg-[#061610]/80 px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#e1ba68] uppercase backdrop-blur-md">
                  {meta.tag}
                </span>
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#c89738]/15 text-[#e1ba68] ring-1 ring-[#e1ba68]/30">
                      <DynamicIcon name={current.iconName} className="h-5 w-5" />
                    </div>
                    {current.metric ? (
                      <span className="font-mono text-sm font-bold text-[#e1ba68]">
                        {current.metric}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-[#faf9f6] sm:text-3xl">
                    {current.title}
                  </h3>
                  {current.description ? (
                    <p className="mt-4 text-base leading-relaxed text-[#faf9f6]/80">
                      {current.description}
                    </p>
                  ) : null}

                  <div className="mt-7">
                    <Link
                      href={meta.href}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#e1ba68]/45 bg-[#061610]/60 px-5 py-2.5 text-sm font-semibold text-[#e1ba68] transition hover:bg-[#c89738] hover:text-[#061610]"
                    >
                      <span>{meta.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                {slides.length > 1 ? (
                  <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                    <div className="flex items-center gap-2" role="tablist" aria-label="Business verticals">
                      {slides.map((slide, idx) => (
                        <button
                          key={slide.title}
                          type="button"
                          role="tab"
                          aria-selected={idx === activeIndex}
                          aria-label={`Show ${slide.title}`}
                          onClick={() => setActiveIndex(idx)}
                          className={`h-2 rounded-full transition-all ${
                            idx === activeIndex
                              ? "w-8 bg-[#e1ba68]"
                              : "w-2.5 bg-white/30 hover:bg-white/55"
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)
                        }
                        aria-label="Previous vertical"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#faf9f6] transition hover:border-[#e1ba68] hover:text-[#e1ba68]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveIndex((prev) => (prev + 1) % slides.length)}
                        aria-label="Next vertical"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#faf9f6] transition hover:border-[#e1ba68] hover:text-[#e1ba68]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
