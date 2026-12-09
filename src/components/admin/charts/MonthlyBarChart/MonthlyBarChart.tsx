import type { MonthlyBarChartProps } from "./MonthlyBarChart.types";
import styles from "./MonthlyBarChart.module.scss";

export function MonthlyBarChart({ title, subtitle, data }: MonthlyBarChartProps) {
  const maxCount = Math.max(1, ...data.map((d) => d.count));
  const total = data.reduce((sum, d) => sum + d.count, 0);

  return (
    <section className={styles.card} aria-label={title}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>{title}</h3>
          {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
        </div>
        <span className={styles.totalPill}>Total: {total}</span>
      </div>

      <div className={styles.chartArea}>
        {data.map((point) => {
          const pct = point.count > 0 ? Math.max(8, Math.round((point.count / maxCount) * 100)) : 2;
          return (
            <div key={point.month} className={styles.barCol}>
              <span className={styles.barValue}>{point.count}</span>
              <div className={styles.barTrack}>
                <div
                  className={`${styles.barFill} ${point.count === 0 ? styles.barFillZero : ""}`}
                  style={{ height: `${pct}%` }}
                  title={`${point.month}: ${point.count}`}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.monthRow}>
        {data.map((point) => (
          <span key={point.month} className={styles.monthLabel}>
            {point.month}
          </span>
        ))}
      </div>
    </section>
  );
}
