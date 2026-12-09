import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { MediaLibraryClient } from "@/components/admin/media/MediaLibraryClient";
import styles from "./MediaPage.module.scss";

export const metadata: Metadata = { title: "Media Library" };

async function PageInner() {
  const user = await requireAdminSession("media");
  const readOnly = user.role.type === "viewer";
  return (
    <div className={styles.page}>
      <MediaLibraryClient readOnly={readOnly} />
    </div>
  );
}

export default function AdminMediaPage() {
  return (
    <Suspense fallback={<LoadingSkeleton variant="cards" rows={6} />}>
      <PageInner />
    </Suspense>
  );
}
