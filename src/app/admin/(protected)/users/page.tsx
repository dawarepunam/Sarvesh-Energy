import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { UsersManagerClient } from "@/components/admin/users/UsersManagerClient";
import styles from "./UsersPage.module.scss";

export const metadata: Metadata = { title: "Users & Roles" };

async function PageInner() {
  const user = await requireAdminSession("users");
  return (
    <div className={styles.page}>
      <UsersManagerClient currentUserId={user.id} currentRoleType={user.role.type} />
    </div>
  );
}

export default function AdminUsersPage() {
  return (
    <Suspense fallback={<LoadingSkeleton variant="table" rows={4} />}>
      <PageInner />
    </Suspense>
  );
}
