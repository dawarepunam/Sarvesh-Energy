import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { WebsiteCompanyEditor } from "@/components/admin/website/WebsiteCompanyEditor";
import styles from "./CompanyPage.module.scss";

export const metadata: Metadata = { title: "Company Management" };

async function PageInner() {
  const user = await requireAdminSession("website");
  return (
    <div className={styles.page}>
      <WebsiteCompanyEditor readOnly={user.role.type === "viewer"} />
    </div>
  );
}

export default function AdminWebsiteCompanyPage() {
  return (
    <Suspense fallback={<LoadingSkeleton variant="block" />}>
      <PageInner />
    </Suspense>
  );
}
