import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { WebsiteSustainabilityEditor } from "@/components/admin/website/WebsiteSustainabilityEditor";
import styles from "./SustainabilityPage.module.scss";

export const metadata: Metadata = { title: "Sustainability Management" };

async function PageInner() {
  const user = await requireAdminSession("website");
  return (
    <div className={styles.page}>
      <WebsiteSustainabilityEditor readOnly={user.role.type === "viewer"} />
    </div>
  );
}

export default function AdminWebsiteSustainabilityPage() {
  return (
    <Suspense fallback={<LoadingSkeleton variant="block" />}>
      <PageInner />
    </Suspense>
  );
}
