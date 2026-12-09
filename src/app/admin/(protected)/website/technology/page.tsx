import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { WebsiteTechnologyManager } from "@/components/admin/website/WebsiteTechnologyManager";
import styles from "./TechnologyPage.module.scss";

export const metadata: Metadata = { title: "Technology Management" };

async function PageInner() {
  const user = await requireAdminSession("website");
  return (
    <div className={styles.page}>
      <WebsiteTechnologyManager readOnly={user.role.type === "viewer"} />
    </div>
  );
}

export default function AdminWebsiteTechnologyPage() {
  return (
    <Suspense fallback={<LoadingSkeleton variant="block" />}>
      <PageInner />
    </Suspense>
  );
}
