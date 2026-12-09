import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CallToActionData } from "@/types/strapi";
import { Reveal } from "@/components/ui/Reveal";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Home.module.css";

export function HomeEnquiryCTA({ data }: { data?: CallToActionData | null }) {
  if (!data) return null;

  const primaryHref = data.primaryButton?.href || "/contact#enquiry-form";
  const primaryLabel = data.primaryButton?.label || "Enquire Now";

  return (
    <section className={styles.sectionDark}>
      <div className={styles.sectionInner}>
        <Reveal>
          <div className="relative overflow-hidden rounded-xl border border-[#8bc34a]/30 bg-[#0d3b26] p-8 sm:p-12 lg:p-16">
            {data.backgroundImage ? (
              <div className="pointer-events-none absolute inset-0 opacity-20">
                <StrapiImage
                  media={data.backgroundImage}
                  fallbackAlt={data.title}
                  preferredSize="large"
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            ) : null}

            <div className="relative z-10 max-w-2xl">
              {data.eyebrow ? <p className={styles.eyebrowLight}>{data.eyebrow}</p> : null}
              <h2 className="mt-3 font-display text-3xl font-semibold text-[#f9faf8] sm:text-4xl lg:text-5xl">
                Let&apos;s Build a Sustainable Energy Future Together
              </h2>
              {data.description ? (
                <p className="mt-4 text-base leading-relaxed text-[#f9faf8]/80">
                  {data.description}
                </p>
              ) : null}
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={primaryHref}
                  className="inline-flex items-center gap-2 rounded-md bg-[#8bc34a] px-6 py-3.5 text-sm font-semibold text-[#08291a] transition hover:bg-[#a5d66b]"
                >
                  <span>{primaryLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={data.secondaryButton?.href || "/contact"}
                  className="inline-flex items-center rounded-md border border-[#f9faf8]/30 px-6 py-3.5 text-sm font-semibold text-[#f9faf8] transition hover:border-[#8bc34a] hover:text-[#a5d66b]"
                >
                  {data.secondaryButton?.label || "Contact Our Team"}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
