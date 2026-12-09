"use client";

import Link from "next/link";
import { ArrowRight, Compass, Layers, Sun, Wind } from "lucide-react";
import { motion } from "framer-motion";
import type { HeroSectionData } from "@/types/strapi";
import { resolveStrapiMediaUrl } from "@/lib/strapi-media";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Home.module.css";

const QUICK_PILLARS = [
  {
    label: "Solar Energy",
    sub: "Utility PV & Bifacial Parks",
    href: "/business-verticals/solar-energy",
    Icon: Sun,
  },
  {
    label: "Wind Energy",
    sub: "High-Wind Corridor Assessment",
    href: "/business-verticals/wind-energy",
    Icon: Wind,
  },
  {
    label: "Technology Stack",
    sub: "TOPCon, HJT, SCADA & BESS",
    href: "/technology",
    Icon: Compass,
  },
  {
    label: "5-Stage Process",
    sub: "Assess & Validate to Operate",
    href: "/development-process",
    Icon: Layers,
  },
];

export function HomeHero({ hero }: { hero: HeroSectionData }) {
  const reduceMotion = useReducedMotionSafe();
  const videoUrl = resolveStrapiMediaUrl(hero.backgroundVideo, "original");
  const primaryHref = hero.primaryCta?.href || "/projects";
  const primaryLabel = hero.primaryCta?.label || "Explore Projects";
  const secondaryHref = hero.secondaryCta?.href || "/contact";
  const secondaryLabel = hero.secondaryCta?.label || "Contact Us";

  return (
    <section className={styles.heroSection}>
      <div className={styles.heroMedia}>
        {videoUrl ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            className="h-full w-full object-cover"
          >
            <source src={videoUrl} />
          </video>
        ) : (
          <StrapiImage
            media={hero.backgroundImage}
            fallbackAlt={hero.heading}
            preferredSize="large"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}
      </div>

      <div className={styles.heroOverlay} />

      <div className={styles.container}>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {hero.eyebrow ? (
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#e1ba68]/35 bg-[#061610]/65 px-3.5 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#e1ba68]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#e1ba68] uppercase">
                  {hero.eyebrow}
                </span>
              </div>
            ) : null}

            <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-[#faf9f6] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {hero.heading}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#faf9f6]/86 sm:text-lg">
              {hero.subheading}
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href={primaryHref}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#d4a342] to-[#c18d2b] px-6 py-3.5 text-sm font-bold text-[#061610] shadow-lg shadow-black/25 transition hover:brightness-105"
              >
                <span>{primaryLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/8 px-6 py-3.5 text-sm font-semibold text-[#faf9f6] backdrop-blur-sm transition hover:border-[#e1ba68] hover:bg-white/14"
              >
                <span>{secondaryLabel}</span>
              </Link>
            </div>
          </motion.div>

          <motion.aside
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/15 bg-[#061610]/78 p-5 shadow-2xl backdrop-blur-xl sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#e1ba68] uppercase">
                  Platform Navigator
                </span>
                <span className="rounded bg-[#277957]/30 px-2 py-0.5 text-[11px] font-medium text-[#faf9f6]">
                  Clean Energy · India
                </span>
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {QUICK_PILLARS.map(({ label, sub, href, Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition hover:border-[#e1ba68]/60 hover:bg-white/[0.09]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0c291e] text-[#e1ba68] ring-1 ring-white/10">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#faf9f6] group-hover:text-[#e1ba68]">
                          {label}
                        </p>
                        <p className="truncate text-xs text-[#faf9f6]/65">{sub}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#faf9f6]/50 transition group-hover:translate-x-0.5 group-hover:text-[#e1ba68]" />
                  </Link>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>

        {hero.heroStats && hero.heroStats.length > 0 ? (
          <div className="mt-10 grid gap-5 rounded-2xl border border-white/15 bg-[#061610]/75 p-5 backdrop-blur-md sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
            {hero.heroStats.map((stat, idx) => (
              <div
                key={`${stat.label}-${idx}`}
                className="border-white/10 lg:border-r lg:pr-4 lg:last:border-r-0"
              >
                <div className="font-mono text-xl font-bold text-[#e1ba68] sm:text-2xl">
                  {stat.value}
                  {stat.unit ? (
                    <span className="ml-1 text-sm font-medium text-[#faf9f6]/80">
                      {stat.unit}
                    </span>
                  ) : null}
                </div>
                <div className="mt-1 text-sm font-medium text-[#faf9f6]">{stat.label}</div>
                {stat.verificationNote ? (
                  <div className="mt-0.5 text-xs text-[#faf9f6]/65">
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
