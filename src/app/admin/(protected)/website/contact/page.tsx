import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { WebsiteContactEditor } from "@/components/admin/website/WebsiteContactEditor";
import styles from "./ContactPage.module.scss";

export const metadata: Metadata = { title: "Contact Management" };

async function PageInner() {
  const user = await requireAdminSession("website");
  return (
    <div className={styles.page}>
      <WebsiteContactEditor readOnly={user.role.type === "viewer"} />
    </div>
  );
}

export default function AdminWebsiteContactPage() {
  return (
    <Suspense fallback={<LoadingSkeleton variant="block" />}>
      <PageInner />
    </Suspense>
  );
}
