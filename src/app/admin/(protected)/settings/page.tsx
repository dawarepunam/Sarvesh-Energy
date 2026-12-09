import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { SettingsClient } from "@/components/admin/settings/SettingsClient";
import styles from "./SettingsPage.module.scss";

export const metadata: Metadata = { title: "Settings" };

async function PageInner() {
  const user = await requireAdminSession("settings");
  return (
    <div className={styles.page}>
      <SettingsClient user={user} />
    </div>
  );
}

export default function AdminSettingsPage() {
  return (
    <Suspense fallback={<LoadingSkeleton variant="cards" rows={2} />}>
      <PageInner />
    </Suspense>
  );
}
