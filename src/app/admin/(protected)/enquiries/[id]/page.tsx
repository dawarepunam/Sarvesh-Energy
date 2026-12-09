import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { EnquiryDetailClient } from "@/components/admin/enquiries/EnquiryDetailClient";
import styles from "./EnquiryDetailPage.module.scss";

export const metadata: Metadata = { title: "Enquiry Details" };

async function PageInner({ params }: { params: Promise<{ id: string }> }) {
  const [user, resolved] = await Promise.all([
    requireAdminSession("enquiries"),
    params,
  ]);
  const readOnly = user.role.type === "project_manager" || user.role.type === "viewer";
  return (
    <div className={styles.page}>
      <EnquiryDetailClient documentId={resolved.id} readOnly={readOnly} />
    </div>
  );
}

export default function AdminEnquiryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<LoadingSkeleton variant="block" />}>
      <PageInner params={params} />
    </Suspense>
  );
}
