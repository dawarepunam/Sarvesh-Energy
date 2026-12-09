import { Building2, Clock, Mail, Phone } from "lucide-react";
import type { HeroSectionData } from "@/types/strapi";
import type { ContactDetailItem } from "../types/contact.types";
import { Breadcrumbs } from "@/modules/layout";
import { StrapiImage } from "@/components/ui/StrapiImage";
import styles from "../styles/Contact.module.css";

export function ContactHero({ hero }: { hero?: HeroSectionData | null }) {
  const heading = hero?.heading || "Contact Sarvesh Energy";
  const subheading =
    hero?.subheading ||
    "Connect with our project development, commercial, and corporate teams.";

  return (
    <section className={styles.hero}>
      <div className="absolute inset-0 z-0">
        <StrapiImage
          media={hero?.backgroundImage}
          fallbackAlt={heading}
          preferredSize="large"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className={styles.heroOverlay} />
      <div className={styles.inner}>
        <Breadcrumbs items={[{ label: "Contact" }]} light />
        {hero?.eyebrow ? (
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#8bc34a] uppercase">
            {hero.eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-semibold text-[#f9faf8] sm:text-5xl">
          {heading}
        </h1>
        <p className="mt-4 max-w-2xl text-base text-[#f9faf8]/82 sm:text-lg">
          {subheading}
        </p>
      </div>
    </section>
  );
}

function ChannelIcon({ type }: { type: ContactDetailItem["channelType"] }) {
  switch (type) {
    case "email":
      return <Mail className="h-5 w-5" />;
    case "phone":
      return <Phone className="h-5 w-5" />;
    case "hours":
      return <Clock className="h-5 w-5" />;
    default:
      return <Building2 className="h-5 w-5" />;
  }
}

export function ContactInformation({
  title,
  description,
  details,
}: {
  title?: string | null;
  description?: string | null;
  details?: ContactDetailItem[] | null;
}) {
  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#558b2f] uppercase">
          Corporate Channels
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-[#08291a] sm:text-4xl">
          {title || "Get in Touch"}
        </h2>
        {description ? (
          <p className="mt-3 text-base text-[#464844]">{description}</p>
        ) : null}
      </div>

      {details && details.length > 0 ? (
        <div className="space-y-4">
          {details.map((item, idx) => (
            <div
              key={`${item.title}-${idx}`}
              className="flex items-start gap-4 rounded-xl border border-[#dce5d8] bg-[#f1f5ef]/70 p-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#08291a] text-[#8bc34a]">
                <ChannelIcon type={item.channelType} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#08291a]">{item.title}</h3>
                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-1 block text-sm font-medium text-[#558b2f] hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-1 text-sm text-[#464844]">{item.value}</p>
                )}
                {item.secondaryValue ? (
                  <p className="mt-0.5 text-xs text-[#6b6d69]">{item.secondaryValue}</p>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-[#dce5d8] bg-[#f1f5ef] p-6 text-sm text-[#464844]">
          Corporate office details are currently unavailable.
        </div>
      )}

      {/* Embedded Corporate Office Location Map */}
      <div className="overflow-hidden rounded-xl border border-[#dce5d8] bg-[#ffffff]">
        <div className="flex items-center justify-between border-b border-[#dce5d8] bg-[#f1f5ef]/60 px-4 py-3">
          <span className="font-mono text-[11px] font-semibold tracking-wider text-[#558b2f] uppercase">
            Agarkar Nagar, Pune – 411001
          </span>
          <a
            href="https://www.openstreetmap.org/?mlat=18.5246&mlon=73.8756#map=16/18.5246/73.8756"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#08291a] hover:text-[#558b2f]"
          >
            Open Larger Map
          </a>
        </div>
        <iframe
          title="Sarvesh Energy Corporate Office Map — Agarkar Nagar, Pune"
          src="https://www.openstreetmap.org/export/embed.html?bbox=73.8656%2C18.5186%2C73.8856%2C18.5306&layer=mapnik&marker=18.5246%2C73.8756"
          className="h-56 w-full border-0"
          loading="lazy"
        />
      </div>
    </div>
  );
}
