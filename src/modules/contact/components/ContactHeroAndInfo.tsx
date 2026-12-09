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
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#e1ba68] uppercase">
            {hero.eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold text-[#faf9f6] sm:text-5xl">
          {heading}
        </h1>
        <p className="mt-4 max-w-2xl text-base text-[#faf9f6]/82 sm:text-lg">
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
        <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#277957] uppercase">
          Corporate Channels
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold text-[#0f1412] sm:text-3xl">
          {title || "Get in Touch"}
        </h2>
        {description ? (
          <p className="mt-3 text-base text-[#33403a]">{description}</p>
        ) : null}
      </div>

      {details && details.length > 0 ? (
        <div className="space-y-4">
          {details.map((item, idx) => (
            <div
              key={`${item.title}-${idx}`}
              className="flex items-start gap-4 rounded-xl border border-[#e2ded3] bg-[#f2f0ea] p-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0c291e] text-[#e1ba68]">
                <ChannelIcon type={item.channelType} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#0f1412]">{item.title}</h3>
                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-1 block text-sm font-medium text-[#277957] hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-1 text-sm text-[#33403a]">{item.value}</p>
                )}
                {item.secondaryValue ? (
                  <p className="mt-0.5 text-xs text-[#5c6b64]">{item.secondaryValue}</p>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-[#e2ded3] bg-[#f2f0ea] p-6 text-sm text-[#33403a]">
          Corporate office addresses, emails, and phone numbers are managed in Strapi Contact Settings.
        </div>
      )}
    </div>
  );
}
