import { Inbox } from "lucide-react";
import type { EmptyStateProps } from "./EmptyState.types";
import styles from "./EmptyState.module.scss";

export function EmptyState({
  title,
  description,
  icon,
  action,
}: EmptyStateProps) {
  return (
    <div className={styles.panel}>
      <div className={styles.iconBox}>{icon || <Inbox className="h-5 w-5" />}</div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      {action ? <div className={styles.action}>{action}</div> : null}
    </div>
  );
}
