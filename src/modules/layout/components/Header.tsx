"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu } from "lucide-react";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { resolveStrapiMediaUrl } from "@/lib/strapi-media";
import type { GlobalSettingsData, NavigationItem } from "../types/layout.types";
import type { ButtonLink } from "@/types/strapi";
import { NavDropdown } from "./NavDropdown";
import { MobileMenu } from "./MobileMenu";
import styles from "../styles/Header.module.css";

const STRUCTURAL_NAVIGATION: NavigationItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Company",
    href: "/company",
    subItems: [
      { label: "About Us", href: "/company#about" },
      { label: "Vision & Mission", href: "/company#vision-mission" },
      { label: "Core Values", href: "/company#core-values" },
      { label: "Leadership", href: "/company#leadership" },
    ],
  },
  {
    label: "Business Verticals",
    href: "/business-verticals",
    subItems: [
      { label: "Wind Energy", href: "/business-verticals/wind-energy" },
      { label: "Solar Energy", href: "/business-verticals/solar-energy" },
      { label: "Generation Capacity", href: "/business-verticals/generation-capacity" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Technology", href: "/technology" },
  {
    label: "Strategy & ESG",
    href: "/development-process",
    subItems: [
      { label: "Development Process", href: "/development-process" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Future Growth", href: "/future-growth" },
      { label: "News & Updates", href: "/news" },
      { label: "Careers", href: "/careers" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export function Header({ settings }: { settings: GlobalSettingsData | null }) {
  const pathname = usePathname();
  const scrolled = useScrollPosition(24);
  const isHome = pathname === "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems =
    settings?.navigationItems && settings.navigationItems.length > 0
      ? settings.navigationItems
      : STRUCTURAL_NAVIGATION;

  const primaryCta: ButtonLink = settings?.primaryCta ?? {
    label: "Enquire Now",
    href: "/contact#enquiry-form",
    variant: "primary",
  };

  const logoUrl = resolveStrapiMediaUrl(settings?.logoLight || settings?.logo, "small");
  const siteName = settings?.siteName || "Sarvesh Energy";
  const tagline = settings?.tagline || "";

  return (
    <>
      <header
        className={`${styles.header} ${
          scrolled
            ? styles.headerScrolled
            : isHome
              ? styles.headerTransparent
              : ""
        }`}
      >
        <div className={styles.inner}>
          <Link href="/" className={styles.brand} aria-label={`${siteName} Home`}>
            {logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoUrl}
                alt={settings?.logo?.alternativeText || siteName}
                className="h-9 w-auto object-contain"
              />
            ) : (
              <span className={styles.brandMark} aria-hidden="true">
                SE
              </span>
            )}
            <span className={styles.brandText}>
              <span className={styles.brandName}>{siteName}</span>
              {tagline ? <span className={styles.brandTagline}>{tagline}</span> : null}
            </span>
          </Link>

          <nav aria-label="Main Navigation" className={styles.desktopNav}>
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              if (item.subItems && item.subItems.length > 0) {
                return (
                  <NavDropdown
                    key={item.href}
                    label={item.label}
                    href={item.href}
                    isActive={isActive}
                    items={item.subItems}
                  />
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  target={item.openInNewTab ? "_blank" : undefined}
                  rel={item.openInNewTab ? "noopener noreferrer" : undefined}
                  className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className={styles.actions}>
            <Link href={primaryCta.href} className={styles.enquireBtn}>
              <span>{primaryCta.label}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              aria-label="Open mobile navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className={styles.mobileToggle}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={navItems}
        pathname={pathname}
        primaryCta={primaryCta}
      />
    </>
  );
}
