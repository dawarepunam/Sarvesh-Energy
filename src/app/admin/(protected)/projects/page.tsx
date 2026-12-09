import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { ProjectsListClient } from "@/components/admin/projects/ProjectsListClient";
import styles from "./ProjectsPage.module.scss";

export const metadata: Metadata = { title: "Projects Management" };

async function PageInner() {
  const user = await requireAdminSession("projects");
  const readOnly = user.role.type === "viewer" || user.role.type === "content_manager";
  return (
    <div className={styles.page}>
      <ProjectsListClient readOnly={readOnly} />
    </div>
  );
}

export default function AdminProjectsPage() {
  return (
    <Suspense fallback={<LoadingSkeleton variant="table" rows={5} />}>
      <PageInner />
    </Suspense>
  );
}
