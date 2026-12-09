import type { VisionMissionData } from "../types/company.types";
import { Reveal } from "@/components/ui/Reveal";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Company.module.css";

export function VisionMission({ data }: { data?: VisionMissionData | null }) {
  if (!data) return null;

  return (
    <section id="vision-mission" className="bg-[#121312] py-20 text-[#faf8f3]">
      <div className={styles.inner}>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="grid gap-6 lg:col-span-7">
            <Reveal>
              <div className="rounded-xl border border-[#c8a45d]/25 bg-[#1b1d1b] p-8">
                <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#c8a45d] uppercase">
                  Vision
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#faf8f3]">
                  {data.visionTitle}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#faf8f3]/82">
                  {data.visionStatement}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-xl border border-[#c8a45d]/25 bg-[#1b1d1b] p-8">
                <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#c8a45d] uppercase">
                  Mission
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#faf8f3]">
                  {data.missionTitle}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#faf8f3]/82">
                  {data.missionStatement}
                </p>
              </div>
            </Reveal>
          </div>

          {data.supportingImage ? (
            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10">
                <StrapiImage
                  media={data.supportingImage}
                  fallbackAlt={data.visionTitle}
                  preferredSize="large"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
