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
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c291e] p-8 sm:p-12 lg:p-16">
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
              <h2 className="mt-3 font-display text-3xl font-bold text-[#faf9f6] sm:text-4xl">
                {data.title}
              </h2>
              {data.description ? (
                <p className="mt-4 text-base leading-relaxed text-[#faf9f6]/80">
                  {data.description}
                </p>
              ) : null}
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={primaryHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#c89738] px-6 py-3.5 text-sm font-semibold text-[#061610] transition hover:bg-[#e1ba68]"
                >
                  <span>{primaryLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {data.secondaryButton ? (
                  <Link
                    href={data.secondaryButton.href}
                    className="inline-flex items-center rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-[#faf9f6] transition hover:border-[#e1ba68]"
                  >
                    {data.secondaryButton.label}
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
