import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { ApplicationsManagerClient } from "@/components/admin/careers/ApplicationsManagerClient";
import styles from "./ApplicationsPage.module.scss";

export const metadata: Metadata = { title: "Job Applications" };

async function PageInner({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const [, params] = await Promise.all([
    requireAdminSession("careers"),
    searchParams,
  ]);
  return (
    <div className={styles.page}>
      <ApplicationsManagerClient initialStatus={params.status || ""} />
    </div>
  );
}

export default function AdminApplicationsPage({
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
