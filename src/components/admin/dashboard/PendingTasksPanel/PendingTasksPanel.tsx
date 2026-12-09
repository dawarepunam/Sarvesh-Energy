import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { EmptyState } from "@/components/admin/common/EmptyState";
import { StatusBadge } from "@/components/admin/common/StatusBadge";
import type { PendingTasksPanelProps } from "./PendingTasksPanel.types";
import styles from "./PendingTasksPanel.module.scss";

export function PendingTasksPanel({ tasks }: PendingTasksPanelProps) {
  return (
    <section className={styles.card} aria-label="Pending Tasks">
      <div className={styles.header}>
        <h3 className={styles.title}>Pending Tasks</h3>
        <span className={styles.countBadge}>{tasks.length} Open</span>
      </div>

      {tasks.length === 0 ? (
        <EmptyState
          title="All caught up"
          description="There are no unreviewed enquiries, pending career screenings, or unpublished project drafts."
          icon={<CheckCircle2 className="h-5 w-5" />}
        />
      ) : (
        <div className={styles.list}>
          {tasks.map((task) => {
            const tone =
              task.priority === "high"
                ? "danger"
                : task.priority === "medium"
                ? "gold"
                : "charcoal";

            return (
              <Link key={task.id} href={task.href} className={styles.taskLink}>
                <div>
                  <p className={styles.taskTitle}>{task.title}</p>
                  <p className={styles.taskMeta}>Module: {task.module}</p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge label={task.priority} tone={tone} />
                  <ArrowRight className="h-4 w-4 text-[#5c6b64]" />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
