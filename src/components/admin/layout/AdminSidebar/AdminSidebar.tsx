"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  Briefcase,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
  FolderKanban,
  Globe,
  History,
  Images,
  Inbox,
  LayoutDashboard,
  Newspaper,
  Settings,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import type { AdminSidebarProps } from "./AdminSidebar.types";
import styles from "./AdminSidebar.module.scss";

const SIDEBAR_ICONS: Record<string, LucideIcon> = {
  "layout-dashboard": LayoutDashboard,
  globe: Globe,
  "folder-kanban": FolderKanban,
  inbox: Inbox,
  "file-spreadsheet": FileSpreadsheet,
  briefcase: Briefcase,
  newspaper: Newspaper,
  images: Images,
  users: Users,
  "bar-chart-3": BarChart3,
  settings: Settings,
  history: History,
};

export function AdminSidebar({
  items,
  pathname,
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onCloseMobile,
}: AdminSidebarProps) {
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    website: pathname.startsWith("/admin/website"),
    careers: pathname.startsWith("/admin/careers"),
  });

  const toggleGroup = (id: string) => {
    setExpandedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {mobileOpen ? (
        <div
          className={styles.backdrop}
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      ) : null}

      <aside
        aria-label="Admin Navigation"
        className={`${styles.sidebar} ${mobileOpen ? styles.sidebarOpen : ""} ${
          collapsed ? styles.sidebarCollapsed : ""
        }`}
      >
        <div className={styles.brandBar}>
          <Link href="/admin/dashboard" className={styles.brandLink} onClick={onCloseMobile}>
            <span className={styles.brandBadge} aria-hidden="true">
              SE
            </span>
            {!collapsed ? (
              <span className={styles.brandMeta}>
                <span className={styles.brandTitle}>Sarvesh Energy</span>
                <span className={styles.brandSub}>Corporate Admin</span>
              </span>
            ) : null}
          </Link>

          <button
            type="button"
            onClick={onToggleCollapse}
            className={styles.collapseBtn}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            className={styles.closeMobileBtn}
            aria-label="Close navigation drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className={styles.navScroll}>
          {items.map((item) => {
            const Icon = SIDEBAR_ICONS[item.iconName] ?? LayoutDashboard;
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isActive =
              pathname === item.href ||
              (item.href !== "/admin/dashboard" && pathname.startsWith(`${item.href}/`));
            const isExpanded = Boolean(expandedGroups[item.id]);

            return (
              <div key={item.id} className={styles.navGroup}>
                <div className={styles.navRow}>
                  <Link
                    href={item.href}
                    onClick={onCloseMobile}
                    title={collapsed ? item.label : undefined}
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                  >
                    <Icon className={`${styles.navIcon} h-4 w-4`} />
                    {!collapsed ? (
                      <span className={styles.navLabel}>{item.label}</span>
                    ) : null}
                  </Link>

                  {hasChildren && !collapsed ? (
                    <button
                      type="button"
                      onClick={() => toggleGroup(item.id)}
                      aria-expanded={isExpanded}
                      aria-label={`Toggle ${item.label} submenu`}
                      className={styles.expandBtn}
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  ) : null}
                </div>

                {hasChildren && isExpanded && !collapsed ? (
                  <div className={styles.subList}>
                    {item.children!.map((child) => {
                      const subActive = pathname === child.href;
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={onCloseMobile}
                          className={`${styles.subLink} ${
                            subActive ? styles.subLinkActive : ""
                          }`}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        <div className={styles.footerBar}>
          {collapsed ? "SE" : "Sarvesh Energy Pvt. Ltd."}
        </div>
      </aside>
    </>
  );
}
