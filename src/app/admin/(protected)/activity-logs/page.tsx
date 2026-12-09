import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { ActivityLogsClient } from "@/components/admin/settings/ActivityLogsClient";
import styles from "./ActivityLogsPage.module.scss";

export const metadata: Metadata = { title: "Activity Logs" };

async function PageInner() {
  await requireAdminSession("activity_logs");
  return (
    <div className={styles.page}>
      <ActivityLogsClient />
    </div>
  );
}

export default function AdminActivityLogsPage() {
  return (
    <Suspense fallback={<LoadingSkeleton variant="table" rows={5} />}>
      <PageInner />
    </Suspense>
  );
}
