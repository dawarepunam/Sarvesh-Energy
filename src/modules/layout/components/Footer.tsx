import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { FooterColumn, GlobalSettingsData } from "../types/layout.types";
import styles from "../styles/Footer.module.css";

const STRUCTURAL_FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Corporate",
    links: [
      { label: "Company Overview", href: "/company" },
      { label: "Development Process", href: "/development-process" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Future Growth", href: "/future-growth" },
      { label: "Careers", href: "/careers" },
      { label: "News & Updates", href: "/news" },
    ],
  },
  {
    title: "Verticals & Solutions",
    links: [
      { label: "Wind Energy", href: "/business-verticals/wind-energy" },
      { label: "Solar Energy", href: "/business-verticals/solar-energy" },
      { label: "Generation Capacity", href: "/business-verticals/generation-capacity" },
      { label: "Projects Portfolio", href: "/projects" },
      { label: "Technology Stack", href: "/technology" },
    ],
  },
];

export function Footer({ settings }: { settings: GlobalSettingsData | null }) {
  const siteName = settings?.siteName || "Sarvesh Energy";
  const footerColumns =
    settings?.footerColumns && settings.footerColumns.length > 0
      ? settings.footerColumns
      : STRUCTURAL_FOOTER_COLUMNS;

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div>
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/sarvesh-emblem.svg"
                alt={siteName}
                className="h-10 w-10 shrink-0 object-contain"
              />
              <h2 className={styles.brandHeading}>{siteName}</h2>
            </div>
            {settings?.footerDescription ? (
              <p className={styles.description}>{settings.footerDescription}</p>
            ) : (
              <p className={styles.description}>
                Corporate profile and footer summary are managed via Strapi Global Settings.
              </p>
            )}

            {settings?.socialLinks && settings.socialLinks.length > 0 ? (
              <div className={styles.socialRow}>
                {settings.socialLinks.map((social) => (
                  <a
                    key={`${social.platform}-${social.url}`}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialBadge}
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className={styles.colTitle}>{column.title}</h3>
              <ul className={styles.linkList}>
                {(column.links ?? []).map((link) => (
                  <li key={`${link.href}-${link.label}`}>
                    <Link
                      href={link.href}
                      target={link.openInNewTab ? "_blank" : undefined}
                      rel={link.openInNewTab ? "noopener noreferrer" : undefined}
                      className={styles.footerLink}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className={styles.colTitle}>Contact</h3>
            {settings?.contactDetails && settings.contactDetails.length > 0 ? (
              <div className={styles.contactList}>
                {settings.contactDetails.map((item) => (
                  <div key={`${item.label}-${item.value}`} className={styles.contactItem}>
                    <span className={styles.contactLabel}>{item.label}</span>
                    {item.href ? (
                      <a href={item.href} className={styles.footerLink}>
                        {item.value}
                      </a>
                    ) : (
                      <span>{item.value}</span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className={styles.contactList}>
                <Link href="/contact" className={styles.footerLink}>
                  Contact &amp; Enquiry Portal
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className={styles.bottomBar}>
          <span>
            {settings?.copyrightText ||
              `© ${siteName}. All rights reserved.`}
          </span>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy-policy" className={styles.footerLink}>
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className={styles.footerLink}>
              Terms &amp; Conditions
            </Link>
            <Link href="/contact" className={styles.footerLink}>
              Contact Us
            </Link>
            <Link href="/careers" className={styles.footerLink}>
              Careers
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
