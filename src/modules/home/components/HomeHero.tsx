"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { HeroSectionData } from "@/types/strapi";
import { resolveStrapiMediaUrl } from "@/lib/strapi-media";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import styles from "../styles/Home.module.css";

interface HeroSlide {
  eyebrow: string;
  heading: string;
  subheading: string;
  imageUrl: string;
  imageAlt: string;
}

const DEFAULT_SLIDES: HeroSlide[] = [
  {
    eyebrow: "Sarvesh Energy Private Ltd. · Wind & Solar Enterprise",
    heading: "Clean Energy. Responsible Growth.",
    subheading:
      "Developing renewable energy capabilities through wind and solar power, modern grid infrastructure, and disciplined enterprise management.",
    imageUrl: "/images/wind-vertical.jpg",
    imageAlt: "Utility-scale wind turbines across a scenic ridge at golden hour",
  },
  {
    eyebrow: "Utility-Scale Solar Development",
    heading: "Powering a Sustainable Future",
    subheading:
      "Advancing large-scale solar photovoltaic planning anchored by the proposed 150 MW Hospeth development across ~400 acres of identified land.",
    imageUrl: "/images/solar-vertical.jpg",
    imageAlt: "Utility-scale ground-mounted solar photovoltaic array",
  },
  {
    eyebrow: "Engineering & Grid Telemetry",
    heading: "Innovation in Renewable Energy",
    subheading:
      "Evaluating N-Type TOPCon, HJT, bifacial PV architectures, solar tracking, SCADA analytics, and battery energy storage systems.",
    imageUrl: "/images/scada-engineering.jpg",
    imageAlt: "Renewable energy SCADA monitoring and engineering control center",
  },
  {
    eyebrow: "80 MW Licence · 150–200 MW Expansion Under Process",
    heading: "Building Tomorrow's Energy Infrastructure",
    subheading:
      "Combining an established 80 MW generation licence foundation with a structured five-stage delivery model for long-term stakeholder value.",
    imageUrl: "/images/hero-renewable.jpg",
    imageAlt: "Integrated wind and utility solar renewable energy landscape",
  },
];

export function HomeHero({ hero }: { hero: HeroSectionData }) {
  const reduceMotion = useReducedMotionSafe();
  const cmsImageUrl = resolveStrapiMediaUrl(hero.backgroundImage, "large");

  const slides: HeroSlide[] = DEFAULT_SLIDES.map((slide, idx) =>
    idx === 0
      ? {
          ...slide,
          eyebrow: hero.eyebrow || slide.eyebrow,
          heading: hero.heading || slide.heading,
          subheading: hero.subheading || slide.subheading,
          imageUrl: slide.imageUrl || cmsImageUrl || "/images/hero-renewable.jpg",
        }
      : slide
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying || reduceMotion || slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isPlaying, reduceMotion, slides.length]);

  const current = slides[activeIndex] ?? slides[0];
  const primaryHref = hero.primaryCta?.href || "/projects";
  const primaryLabel = hero.primaryCta?.label || "Explore Projects";
  const secondaryHref = hero.secondaryCta?.href || "/contact";
  const secondaryLabel = hero.secondaryCta?.label || "Contact Us";

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % slides.length);

  return (
    <section className={styles.heroSection} aria-label="Featured Renewable Energy Highlights">
      <div className={styles.heroMedia}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.imageUrl}
            initial={reduceMotion ? false : { opacity: 0.35 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.imageUrl}
              alt={current.imageAlt}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className={styles.heroOverlay} />

      <div className={styles.container}>
        <div className="max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.heading}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#c8a45d]/40 bg-[#121312]/70 px-4 py-1.5 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c8a45d]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#e2c88c] uppercase">
                  {current.eyebrow}
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-[#faf8f3] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
                {current.heading}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#faf8f3]/85 sm:text-lg">
                {current.subheading}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={primaryHref}
              className="inline-flex items-center gap-2 rounded-md bg-[#c8a45d] px-6 py-3.5 text-sm font-semibold text-[#121312] shadow-lg transition hover:bg-[#e2c88c]"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={secondaryHref}
              className="inline-flex items-center gap-2 rounded-md border border-[#faf8f3]/35 bg-[#121312]/40 px-6 py-3.5 text-sm font-semibold text-[#faf8f3] backdrop-blur-xs transition hover:border-[#c8a45d] hover:text-[#e2c88c]"
            >
              <span>{secondaryLabel}</span>
            </Link>
          </div>
        </div>

        {/* Cinematic Slider Controls */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#faf8f3]/15 pt-5">
          <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
            {slides.map((slide, idx) => (
              <button
                key={slide.heading}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Slide ${idx + 1}: ${slide.heading}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? "w-10 bg-[#c8a45d]"
                    : "w-4 bg-[#faf8f3]/35 hover:bg-[#faf8f3]/65"
                }`}
              />
            ))}
            <span className="ml-3 font-mono text-xs text-[#faf8f3]/70">
              0{activeIndex + 1} / 0{slides.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? "Pause hero slideshow" : "Play hero slideshow"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#faf8f3]/20 bg-[#121312]/60 text-[#faf8f3] transition hover:border-[#c8a45d] hover:text-[#e2c88c]"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#faf8f3]/20 bg-[#121312]/60 text-[#faf8f3] transition hover:border-[#c8a45d] hover:text-[#e2c88c]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#faf8f3]/20 bg-[#121312]/60 text-[#faf8f3] transition hover:border-[#c8a45d] hover:text-[#e2c88c]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Verified Foundation Strip */}
        {hero.heroStats && hero.heroStats.length > 0 ? (
          <div className="mt-8 grid gap-5 rounded-xl border border-[#c8a45d]/25 bg-[#121312]/80 p-5 backdrop-blur-md sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
            {hero.heroStats.map((stat, idx) => (
              <div
                key={`${stat.label}-${idx}`}
                className="border-[#faf8f3]/12 lg:border-r lg:pr-4 lg:last:border-r-0"
              >
                <div className="font-mono text-xl font-bold text-[#c8a45d] sm:text-2xl">
                  {stat.value}
                  {stat.unit ? (
                    <span className="ml-1 text-sm font-medium text-[#faf8f3]/80">
                      {stat.unit}
                    </span>
                  ) : null}
                </div>
                <div className="mt-1 text-sm font-medium text-[#faf8f3]">{stat.label}</div>
                {stat.verificationNote ? (
                  <div className="mt-0.5 text-xs text-[#faf8f3]/65">
                    {stat.verificationNote}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
