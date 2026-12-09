import type { StatusBadgeProps } from "./StatusBadge.types";
import styles from "./StatusBadge.module.scss";

export function StatusBadge({ label, tone = "charcoal" }: StatusBadgeProps) {
  return <span className={`${styles.badge} ${styles[tone]}`}>{label}</span>;
}
