import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { ReportsClient } from "@/components/admin/reports/ReportsClient";
import styles from "./ReportsPage.module.scss";

export const metadata: Metadata = { title: "Reports & Analytics" };

async function PageInner() {
  await requireAdminSession("reports");
  return (
    <div className={styles.page}>
      <ReportsClient />
    </div>
  );
}

export default function AdminReportsPage() {
  return (
    <Suspense fallback={<LoadingSkeleton variant="table" rows={5} />}>
      <PageInner />
    </Suspense>
  );
}
