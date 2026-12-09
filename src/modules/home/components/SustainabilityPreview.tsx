import Link from "next/link";
import { ArrowRight, Leaf, ShieldCheck, Users, Wind } from "lucide-react";
import type { ShowcaseSectionData } from "@/types/strapi";
import { Reveal } from "@/components/ui/Reveal";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Home.module.css";

const ESG_PILLARS = [
  { label: "Clean Energy", note: "Low-carbon wind & utility solar generation", Icon: Wind },
  { label: "Responsible Resources", note: "Ecological stewardship & water-conscious O&M", Icon: Leaf },
  { label: "Local Participation", note: "Community engagement across Maharashtra", Icon: Users },
  { label: "Health & Safety", note: "Zero-compromise HSE field standards", Icon: ShieldCheck },
];

export function SustainabilityPreview({ data }: { data?: ShowcaseSectionData | null }) {
  if (!data) return null;

  return (
    <section className={styles.sectionMuted}>
      <div className={styles.sectionInner}>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className={styles.mediaFrame}>
              <StrapiImage
                media={data.image}
                fallbackAlt={data.title}
                preferredSize="large"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6">
            {data.eyebrow ? <p className={styles.eyebrow}>{data.eyebrow}</p> : null}
            <h2 className={styles.sectionHeading}>{data.title}</h2>
            {data.description ? (
              <p className="mt-4 text-base leading-relaxed text-[#464844]">
                {data.description}
              </p>
            ) : null}

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {ESG_PILLARS.map(({ label, note, Icon }) => (
                <div
                  key={label}
                  className="flex items-start gap-3 rounded-lg border border-[#e4dec9] bg-[#ffffff] p-3.5"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#121312] text-[#c8a45d]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#121312]">{label}</p>
                    <p className="mt-0.5 text-xs text-[#6b6d69]">{note}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <Link
                href={data.cta?.href || "/sustainability"}
                className="inline-flex items-center gap-2 rounded-md bg-[#121312] px-6 py-3 text-sm font-semibold text-[#faf8f3] transition hover:bg-[#c8a45d] hover:text-[#121312]"
              >
                <span>{data.cta?.label || "Explore Sustainability"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
