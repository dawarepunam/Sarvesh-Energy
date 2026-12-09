import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { DashboardClient } from "@/components/admin/dashboard/DashboardClient";
import styles from "./DashboardPage.module.scss";

export const metadata: Metadata = {
  title: "Admin Dashboard",
};

async function DashboardView({
  searchParams,
}: {
  searchParams: Promise<{ forbidden?: string }>;
}) {
  const [user, params] = await Promise.all([
    requireAdminSession("dashboard"),
    searchParams,
  ]);

  return (
    <div className={styles.pageShell}>
      <DashboardClient user={user} forbiddenAlert={params.forbidden === "1"} />
    </div>
  );
}

export default function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ forbidden?: string }>;
}) {
  return (
    <Suspense fallback={<LoadingSkeleton variant="cards" rows={4} />}>
      <DashboardView searchParams={searchParams} />
    </Suspense>
  );
}
