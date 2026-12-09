import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { requireAdminSession } from "@/lib/admin/session";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import styles from "./WebsitePage.module.scss";

export const metadata: Metadata = { title: "Website Management" };

const SUBMODULES = [
  {
    title: "Home Page & Footer",
    description: "Hero, company intro, capacity highlights, showcases, CTA, and global footer.",
    href: "/admin/website/home",
    route: "/",
  },
  {
    title: "Company & Governance",
    description: "Corporate overview, CRS Group heritage, Governance, Vision, Mission, and 6 Core Values.",
    href: "/admin/website/company",
    route: "/company",
  },
  {
    title: "Directors & Promoters",
    description: "Add, edit, reorder, and upload portraits for corporate directors.",
    href: "/admin/website/directors",
    route: "/company#leadership",
  },
  {
    title: "Business Verticals & Process",
    description: "Wind Energy, Solar Energy, Generation Capacity, and 5-Stage Development Process.",
    href: "/admin/website/verticals",
    route: "/business-verticals",
  },
  {
    title: "Technology Approach",
    description: "TOPCon, HJT, Bifacial PV, String Inverters, Tracking, SCADA, Robotics, and BESS.",
    href: "/admin/website/technology",
    route: "/technology",
  },
  {
    title: "Sustainability & Future Growth",
    description: "Four responsibility pillars, ESG practices, and future expansion roadmap.",
    href: "/admin/website/sustainability",
    route: "/sustainability",
  },
  {
    title: "Contact, Footer & Socials",
    description: "Pune office address, phone, official emails, website, and social media channels.",
    href: "/admin/website/contact",
    route: "/contact",
  },
];

async function WebsiteHubContent() {
  await requireAdminSession("website");

  return (
    <div>
      <PageHeader
        eyebrow="Strapi 5 Content & Public Sync"
        title="Corporate Website Management"
        description="Select a section below to edit live Strapi content. Publishing automatically revalidates the corresponding public website routes."
      />

      <div className={styles.grid}>
        {SUBMODULES.map((mod) => (
          <Link key={mod.href} href={mod.href} className={styles.card}>
            <div>
              <h3 className={styles.cardTitle}>{mod.title}</h3>
              <p className={styles.cardDesc}>{mod.description}</p>
            </div>
            <div className={styles.cardFoot}>
              <span>Public route: {mod.route}</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function AdminWebsitePage() {
  return (
    <Suspense fallback={<LoadingSkeleton variant="cards" rows={6} />}>
      <WebsiteHubContent />
    </Suspense>
  );
}
