"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, LogOut, Menu } from "lucide-react";
import { resolveModuleTitle } from "@/lib/admin/rbac";
import { ConfirmDialog } from "@/components/admin/common/ConfirmDialog";
import type { AdminHeaderProps } from "./AdminHeader.types";
import styles from "./AdminHeader.module.scss";

export function AdminHeader({
  user,
  pathname,
  loggingOut,
  onOpenMobileNav,
  onLogout,
}: AdminHeaderProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const { title, section } = resolveModuleTitle(pathname);
  const initials = (user.username || user.email || "SE").slice(0, 2).toUpperCase();

  return (
    <>
      <header className={styles.header}>
        <div className={styles.left}>
          <button
            type="button"
            onClick={onOpenMobileNav}
            className={styles.menuBtn}
            aria-label="Open navigation menu"
          >
            <Menu className="h-4 w-4" />
          </button>

          <div className={styles.titleGroup}>
            <span className={styles.sectionLabel}>{section}</span>
            <h1 className={styles.pageTitle}>{title}</h1>
          </div>
        </div>

        <div className={styles.right}>
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.publicLink}
          >
            <span>Public Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>

          <div className={styles.userChip} title={`${user.email} (${user.role.name})`}>
            <span className={styles.userAvatar} aria-hidden="true">
              {initials}
            </span>
            <span className={styles.userMeta}>
              <span className={styles.userName}>{user.username}</span>
              <span className={styles.userRole}>{user.role.name}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            disabled={loggingOut}
            className={styles.logoutBtn}
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      <ConfirmDialog
        open={confirmOpen}
        title="Sign out of Admin Portal"
        description="Your active session cookie will be cleared and you will be returned to the sign-in screen."
        confirmLabel="Sign Out"
        cancelLabel="Stay Signed In"
        loading={loggingOut}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          onLogout();
        }}
      />
    </>
  );
}
