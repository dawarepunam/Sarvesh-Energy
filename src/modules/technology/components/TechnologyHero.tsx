import { Breadcrumbs, type BreadcrumbItem } from "@/modules/layout";
import styles from "../styles/Technology.module.css";

export function TechnologyHero({
  title = "Clean Energy Technology Architecture",
  subtitle = "High-efficiency solar PV architectures, grid-compliant inverters, tracking systems, digital SCADA analytics, and storage integration.",
  breadcrumbs = [{ label: "Technology" }],
}: {
  title?: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
}) {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <Breadcrumbs items={breadcrumbs} light />
        <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#a5d66b] uppercase">
          Engineering &amp; Innovation
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold text-[#faf9f6] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base text-[#faf9f6]/80 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
