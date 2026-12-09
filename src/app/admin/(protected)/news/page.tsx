import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { NewsManagerClient } from "@/components/admin/news/NewsManagerClient";
import styles from "./NewsPage.module.scss";

export const metadata: Metadata = { title: "News Management" };

async function PageInner() {
  const user = await requireAdminSession("news");
  const readOnly = user.role.type === "viewer";
  return (
    <div className={styles.page}>
      <NewsManagerClient readOnly={readOnly} />
    </div>
  );
}

export default function AdminNewsPage() {
  return (
    <Suspense fallback={<LoadingSkeleton variant="table" rows={4} />}>
      <PageInner />
    </Suspense>
  );
}
