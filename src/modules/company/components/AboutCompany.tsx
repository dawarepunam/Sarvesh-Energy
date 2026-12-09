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
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#f26722] uppercase">
              About Us
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#0f172a] sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#334155]">{summary}</p>
            <div className="mt-4">
              <RichTextBlocks content={body} />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#c89738]/25 bg-[#0b1120] shadow-xl">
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

        {/* Strategic Partners & Infrastructure Visual Strip */}
        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {[
            {
              title: "Utility-Scale Solar",
              sub: "Bifacial & TOPCon Parks",
              src: "/site-media/solar-vertical.jpg",
            },
            {
              title: "Wind Corridor Partners",
              sub: "High-Yield Turbine Arrays",
              src: "/site-media/wind-vertical.jpg",
            },
            {
              title: "SCADA & Grid Partners",
              sub: "Real-Time Telemetry & BESS",
              src: "/site-media/scada-engineering.jpg",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-[#e2e8f0] bg-[#0b1120] shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#c89738]/60"
            >
              <img
                src={item.src}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070b14]/90 via-[#070b14]/25 to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#ffb830] uppercase">
                  {item.sub}
                </p>
                <p className="mt-0.5 font-display text-base font-semibold text-white">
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
