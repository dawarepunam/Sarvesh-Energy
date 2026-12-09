import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { StatCardProps } from "./StatCard.types";
import styles from "./StatCard.module.scss";

export function StatCard({
  label,
  value,
  hint,
  href,
  icon,
  tone = "forest",
}: StatCardProps) {
  return (
    <Link href={href} className={styles.card}>
      <div className={styles.topRow}>
        <p className={styles.label}>{label}</p>
        <span className={`${styles.iconBox} ${styles[tone]}`} aria-hidden="true">
          {icon}
        </span>
      </div>

      <div className={styles.bottomRow}>
        <div>
          <p className={styles.value}>{value}</p>
          {hint ? <p className={styles.hint}>{hint}</p> : null}
        </div>
        <ArrowUpRight className={`${styles.arrow} h-4 w-4`} aria-hidden="true" />
      </div>
    </Link>
  );
}
