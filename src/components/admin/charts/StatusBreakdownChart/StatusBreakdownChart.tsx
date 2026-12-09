import type { StatusBreakdownChartProps } from "./StatusBreakdownChart.types";
import styles from "./StatusBreakdownChart.module.scss";

export function StatusBreakdownChart({
  title,
  subtitle,
  data,
  accent = "forest",
}: StatusBreakdownChartProps) {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <section className={styles.card} aria-label={title}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>{title}</h3>
          {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
        </div>
        <span className={styles.totalPill}>Total: {total}</span>
      </div>

      <div className={styles.list}>
        {data.map((item) => {
          const pct = total > 0 ? Math.round((item.count / total) * 100) : 0;
          return (
            <div key={item.status} className={styles.row}>
              <div className={styles.labelRow}>
                <span className={styles.statusName}>{item.status}</span>
                <span className={styles.countText}>
                  {item.count} ({pct}%)
                </span>
              </div>
              <div className={styles.track} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                <div
                  className={accent === "gold" ? styles.fillGold : styles.fillForest}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
