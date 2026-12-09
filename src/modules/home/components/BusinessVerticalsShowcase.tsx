"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Sun, Wind } from "lucide-react";
import type { ShowcaseSectionData } from "@/types/strapi";
import type { BusinessHighlightItem } from "../types/home.types";
import { Reveal } from "@/components/ui/Reveal";
import styles from "../styles/Home.module.css";

const WIND_CAPABILITIES = [
  "Wind energy development & resource screening",
  "Participation in wind power generation",
  "Modern turbine technologies & rotor sizing",
  "Substation & regional grid connectivity",
  "SCADA operational performance monitoring",
  "Long-term asset management & preventive care",
];

const SOLAR_CAPABILITIES = [
  "Utility-scale solar PV development",
  "High-efficiency N-Type & bifacial PV technology",
  "Technical solar project planning & land assessment",
  "Evacuation & energy generation infrastructure",
  "Structured five-stage project development",
];

export function BusinessVerticalsShowcase({
  showcase,
  cards,
}: {
  showcase?: ShowcaseSectionData | null;
  cards?: BusinessHighlightItem[] | null;
}) {
  if (!showcase && (!cards || cards.length === 0)) return null;

  const windCard = cards?.find((c) => c.title.toLowerCase().includes("wind"));
  const solarCard = cards?.find((c) => c.title.toLowerCase().includes("solar"));

  return (
    <section className={styles.sectionDark} aria-label="Business Verticals">
      <div className={styles.sectionInner}>
        <div className="flex flex-col justify-between gap-6 border-b border-[#f9faf8]/12 pb-10 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className={styles.eyebrowLight}>
              {showcase?.eyebrow || "02 | Business Verticals"}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#f9faf8] sm:text-4xl lg:text-5xl">
              {showcase?.title || "Wind Energy & Solar Energy"}
            </h2>
            {showcase?.description ? (
              <p className="mt-4 text-base leading-relaxed text-[#f9faf8]/75">
                {showcase.description}
              </p>
            ) : null}
          </Reveal>

          <Link
            href={showcase?.cta?.href || "/business-verticals"}
            className="inline-flex items-center gap-2 self-start rounded-md border border-[#8bc34a]/50 px-5 py-3 text-sm font-semibold text-[#a5d66b] transition hover:bg-[#8bc34a] hover:text-[#08291a]"
          >
            <span>{showcase?.cta?.label || "All Verticals Overview"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Vertical 1: Wind Energy */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className={styles.mediaFrame}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/wind-vertical.jpg"
                alt="Sarvesh Energy Wind Energy Turbines"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-md border border-[#8bc34a]/35 bg-[#08291a]/85 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#a5d66b] uppercase backdrop-blur-xs">
                <Wind className="h-3.5 w-3.5" />
                <span>Wind Energy Vertical</span>
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#8bc34a] uppercase">
              Vertical 01 · Wind Generation
            </p>
            <h3 className="mt-2 font-display text-3xl font-semibold text-[#f9faf8] sm:text-4xl">
              {windCard?.title || "Wind Energy"}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#f9faf8]/80">
              {windCard?.description ||
                "Participation in wind energy generation, modern turbine technologies, grid connectivity, operational performance monitoring and asset management."}
            </p>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {WIND_CAPABILITIES.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-sm text-[#f9faf8]/85"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8bc34a]" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href="/business-verticals/wind-energy"
                className="inline-flex items-center gap-2 rounded-md bg-[#8bc34a] px-6 py-3 text-sm font-semibold text-[#08291a] transition hover:bg-[#a5d66b]"
              >
                <span>Explore Wind Energy</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Vertical 2: Solar Energy */}
        <div className="mt-16 grid items-center gap-10 border-t border-[#f9faf8]/12 pt-16 lg:grid-cols-12">
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#8bc34a] uppercase">
              Vertical 02 · Utility Solar PV
            </p>
            <h3 className="mt-2 font-display text-3xl font-semibold text-[#f9faf8] sm:text-4xl">
              {solarCard?.title || "Solar Energy"}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#f9faf8]/80">
              {solarCard?.description ||
                "Developing utility-scale ground-mounted solar photovoltaic infrastructure anchored by disciplined site planning, technology selection and reliable grid tie-in."}
            </p>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {SOLAR_CAPABILITIES.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-sm text-[#f9faf8]/85"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8bc34a]" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href="/business-verticals/solar-energy"
                className="inline-flex items-center gap-2 rounded-md bg-[#8bc34a] px-6 py-3 text-sm font-semibold text-[#08291a] transition hover:bg-[#a5d66b]"
              >
                <span>Explore Solar Energy</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="order-1 lg:order-2 lg:col-span-6">
            <div className={styles.mediaFrame}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/solar-vertical.jpg"
                alt="Utility-Scale Solar Energy Infrastructure"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-md border border-[#8bc34a]/35 bg-[#08291a]/85 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#a5d66b] uppercase backdrop-blur-xs">
                <Sun className="h-3.5 w-3.5" />
                <span>Solar Energy Vertical</span>
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
