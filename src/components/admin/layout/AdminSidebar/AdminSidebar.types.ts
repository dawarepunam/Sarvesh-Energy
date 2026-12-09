import type { AdminNavItem } from "@/types/admin";

export interface AdminSidebarProps {
  items: AdminNavItem[];
  pathname: string;
  collapsed: boolean;
  mobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
}
