import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { ProjectEditorForm } from "@/components/admin/projects/ProjectEditorForm";
import styles from "./NewProjectPage.module.scss";

export const metadata: Metadata = { title: "Create Project" };

async function PageInner() {
  const user = await requireAdminSession("projects");
  const readOnly = user.role.type === "viewer";
  return (
    <div className={styles.page}>
      <ProjectEditorForm readOnly={readOnly} />
    </div>
  );
}

export default function AdminNewProjectPage() {
  return (
    <Suspense fallback={<LoadingSkeleton variant="block" />}>
      <PageInner />
    </Suspense>
  );
}
