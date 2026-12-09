import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { EnquiriesListClient } from "@/components/admin/enquiries/EnquiriesListClient";
import styles from "./EnquiriesPage.module.scss";

export const metadata: Metadata = { title: "Enquiries Management" };

async function PageInner({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const [user, params] = await Promise.all([
    requireAdminSession("enquiries"),
    searchParams,
  ]);
  const readOnly = user.role.type === "project_manager" || user.role.type === "viewer";

  return (
    <div className={styles.page}>
      <EnquiriesListClient
        initialStatusFilter={params.status || ""}
        readOnly={readOnly}
      />
    </div>
  );
}

export default function AdminEnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  return (
    <Suspense fallback={<LoadingSkeleton variant="table" rows={5} />}>
      <PageInner searchParams={searchParams} />
    </Suspense>
  );
}
