import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { QuotationsListClient } from "@/components/admin/quotations/QuotationsListClient";
import styles from "./QuotationsPage.module.scss";

export const metadata: Metadata = { title: "Quotations Management" };

async function PageInner() {
  const user = await requireAdminSession("quotations");
  const readOnly = user.role.type === "project_manager" || user.role.type === "viewer";
  return (
    <div className={styles.page}>
      <QuotationsListClient readOnly={readOnly} />
    </div>
  );
}

export default function AdminQuotationsPage() {
  return (
    <Suspense fallback={<LoadingSkeleton variant="table" rows={4} />}>
      <PageInner />
    </Suspense>
  );
}
