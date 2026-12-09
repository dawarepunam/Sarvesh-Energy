import type { VisionMissionData } from "../types/company.types";
import { Reveal } from "@/components/ui/Reveal";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Company.module.css";

export function VisionMission({ data }: { data?: VisionMissionData | null }) {
  if (!data) return null;

  return (
    <>
      {/* Dedicated Vision Section — Dark Charcoal Split */}
      <section id="vision-mission" className="bg-[#08291a] py-20 text-[#f9faf8]">
        <div className={styles.inner}>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#8bc34a] uppercase">
                Our Vision
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[#f9faf8] sm:text-5xl">
                {data.visionTitle}
              </h2>
              <div className="mt-5 h-px w-16 bg-[#8bc34a]" />
              <p className="mt-6 text-lg leading-relaxed text-[#f9faf8]/85">
                {data.visionStatement}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#8bc34a]/30 bg-[#0d3b26] shadow-2xl">
                {data.supportingImage ? (
                  <StrapiImage
                    media={data.supportingImage}
                    fallbackAlt={data.visionTitle}
                    preferredSize="large"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src="/images/hero-renewable.jpg"
                    alt={data.visionTitle}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Dedicated Mission Section — Warm Ivory Asymmetric Split */}
      <section className="bg-[#f9faf8] py-20 text-[#08291a]">
        <div className={styles.inner}>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="order-2 lg:order-1 lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#dce5d8] bg-[#0d3b26] shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/solar-vertical.jpg"
                  alt={data.missionTitle}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-7">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#558b2f] uppercase">
                Our Mission
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[#08291a] sm:text-5xl">
                {data.missionTitle}
              </h2>
              <div className="mt-5 h-px w-16 bg-[#8bc34a]" />
              <p className="mt-6 text-lg leading-relaxed text-[#464844]">
                {data.missionStatement}
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
