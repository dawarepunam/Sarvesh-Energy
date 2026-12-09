"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { getVisibleAdminNavigation } from "@/lib/admin/rbac";
import { useAdminAuth } from "@/hooks/admin";
import { AdminSidebar } from "../AdminSidebar";
import { AdminHeader } from "../AdminHeader";
import type { AdminShellProps } from "./AdminShell.types";
import styles from "./AdminShell.module.scss";

export function AdminShell({ initialUser, children }: AdminShellProps) {
  const pathname = usePathname();
  const { user, loggingOut, logout } = useAdminAuth(initialUser);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeUser = user ?? initialUser;
  const navItems = useMemo(
    () => getVisibleAdminNavigation(activeUser),
    [activeUser]
  );

  return (
    <div className={styles.shell}>
      <AdminSidebar
        items={navItems}
        pathname={pathname}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileOpen}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className={styles.mainColumn}>
        <AdminHeader
          user={activeUser}
          pathname={pathname}
          loggingOut={loggingOut}
          onOpenMobileNav={() => setMobileOpen(true)}
          onLogout={logout}
        />

        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}
