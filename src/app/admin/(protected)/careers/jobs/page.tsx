import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { JobsManagerClient } from "@/components/admin/careers/JobsManagerClient";
import styles from "./JobsPage.module.scss";

export const metadata: Metadata = { title: "Job Openings" };

async function PageInner() {
  const user = await requireAdminSession("careers");
  const readOnly = user.role.type === "viewer";
  return (
    <div className={styles.page}>
      <JobsManagerClient readOnly={readOnly} />
    </div>
  );
}

export default function AdminJobsPage() {
  return (
    <Suspense fallback={<LoadingSkeleton variant="table" rows={4} />}>
      <PageInner />
    </Suspense>
  );
}
