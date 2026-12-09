import type { LoadingSkeletonProps } from "./LoadingSkeleton.types";
import styles from "./LoadingSkeleton.module.scss";

export function LoadingSkeleton({
  variant = "block",
  rows = 5,
}: LoadingSkeletonProps) {
  if (variant === "shell") {
    return (
      <div className={styles.shellWrap} aria-busy="true" aria-label="Loading admin workspace">
        <aside className={styles.sidebarSkeleton}>
          <div className={styles.sidebarBar} />
          {Array.from({ length: 7 }).map((_, idx) => (
            <div key={idx} className={styles.sidebarBar} />
          ))}
        </aside>
        <div className={styles.contentWrap}>
          <div className={styles.headerSkeleton} />
          <div className={styles.cardsGrid}>
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className={styles.cardBox} />
            ))}
          </div>
          <div className={styles.block} />
        </div>
      </div>
    );
  }

  if (variant === "cards") {
    return (
      <div className={styles.cardsGrid} aria-busy="true">
        {Array.from({ length: rows }).map((_, idx) => (
          <div key={idx} className={styles.cardBox} />
        ))}
      </div>
    );
  }

  if (variant === "table") {
    return (
      <div className={styles.tableBox} aria-busy="true">
        {Array.from({ length: rows }).map((_, idx) => (
          <div key={idx} className={styles.row} />
        ))}
      </div>
    );
  }

  return <div className={styles.block} aria-busy="true" />;
}
