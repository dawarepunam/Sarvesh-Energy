import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { WebsiteVerticalsEditor } from "@/components/admin/website/WebsiteVerticalsEditor";
import styles from "./VerticalsPage.module.scss";

export const metadata: Metadata = { title: "Business Verticals Management" };

async function PageInner() {
  const user = await requireAdminSession("website");
  return (
    <div className={styles.page}>
      <WebsiteVerticalsEditor readOnly={user.role.type === "viewer"} />
    </div>
  );
}

export default function AdminWebsiteVerticalsPage() {
  return (
    <Suspense fallback={<LoadingSkeleton variant="block" />}>
      <PageInner />
    </Suspense>
  );
}
