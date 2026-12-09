import type { StrapiMedia } from "@/types/strapi";
import { Reveal } from "@/components/ui/Reveal";
import { RichTextBlocks } from "@/components/ui/RichTextBlocks";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Company.module.css";

export function AboutCompany({
  title,
  summary,
  body,
  image,
}: {
  title: string;
  summary: string;
  body?: string | null;
  image?: StrapiMedia | null;
}) {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.inner}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#9a7b3e] uppercase">
              About Us
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#121312] sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#464844]">{summary}</p>
            <div className="mt-4">
              <RichTextBlocks content={body} />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#c8a45d]/30 bg-[#1b1d1b] shadow-xl">
              <StrapiImage
                media={image}
                fallbackAlt={title}
                preferredSize="large"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </Reveal>
        </div>

        {/* Strategic Infrastructure Capabilities Strip */}
        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {[
            {
              title: "Utility-Scale Solar",
              sub: "Bifacial & TOPCon Parks",
              src: "/images/solar-vertical.jpg",
            },
            {
              title: "Wind Generation",
              sub: "High-Yield Turbine Arrays",
              src: "/images/wind-vertical.jpg",
            },
            {
              title: "SCADA & Grid Telemetry",
              sub: "Real-Time Monitoring & BESS",
              src: "/images/scada-engineering.jpg",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-[#e4dec9] bg-[#121312] shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#c8a45d]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121312]/90 via-[#121312]/25 to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#c8a45d] uppercase">
                  {item.sub}
                </p>
                <p className="mt-0.5 font-display text-lg font-semibold text-[#faf8f3]">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
