import Link from "next/link";
import { History } from "lucide-react";
import { EmptyState } from "@/components/admin/common/EmptyState";
import { StatusBadge } from "@/components/admin/common/StatusBadge";
import type { RecentActivityListProps } from "./RecentActivityList.types";
import styles from "./RecentActivityList.module.scss";

function formatShortDate(iso: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function RecentActivityList({ items }: RecentActivityListProps) {
  return (
    <section className={styles.card} aria-label="Recent Activities">
      <div className={styles.header}>
        <h3 className={styles.title}>Recent Activities</h3>
        <Link href="/admin/activity-logs" className={styles.viewAll}>
          View Logs
        </Link>
      </div>

      {items.length === 0 ? (
        <EmptyState
          title="No recent activity recorded"
          description="Operational events, enquiry submissions, and administrative updates will appear here."
          icon={<History className="h-5 w-5" />}
        />
      ) : (
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.id} className={styles.item}>
              <div className={styles.itemMain}>
                <p className={styles.itemAction}>
                  {item.action}
                  {item.recordTitle ? ` — ${item.recordTitle}` : ""}
                </p>
                <p className={styles.itemMeta}>
                  {item.actorName}
                  {item.summary ? ` · ${item.summary}` : ""}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <StatusBadge label={item.module} tone="charcoal" />
                <span className={styles.timestamp}>{formatShortDate(item.createdAt)}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
