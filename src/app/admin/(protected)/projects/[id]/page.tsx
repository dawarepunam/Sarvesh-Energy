import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { ProjectEditorForm } from "@/components/admin/projects/ProjectEditorForm";
import styles from "./ProjectDetailPage.module.scss";

export const metadata: Metadata = { title: "Edit Project" };

async function PageInner({ params }: { params: Promise<{ id: string }> }) {
  const [user, resolved] = await Promise.all([
    requireAdminSession("projects"),
    params,
  ]);
  const readOnly = user.role.type === "viewer";
  return (
    <div className={styles.page}>
      <ProjectEditorForm documentId={resolved.id} readOnly={readOnly} />
    </div>
  );
}

export default function AdminProjectDetailPage({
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
