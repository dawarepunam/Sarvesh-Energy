import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { WebsiteDirectorsEditor } from "@/components/admin/website/WebsiteDirectorsEditor";
import styles from "./DirectorsPage.module.scss";

export const metadata: Metadata = { title: "Directors Management" };

async function PageInner() {
  const user = await requireAdminSession("website");
  return (
    <div className={styles.page}>
      <WebsiteDirectorsEditor readOnly={user.role.type === "viewer"} />
    </div>
  );
}

export default function AdminWebsiteDirectorsPage() {
  return (
    <Suspense fallback={<LoadingSkeleton variant="block" />}>
      <PageInner />
    </Suspense>
  );
}
