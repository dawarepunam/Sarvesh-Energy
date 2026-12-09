import type { AdminModuleKey } from "./auth.types";

export interface AdminNavChildItem {
  label: string;
  href: string;
}

export interface AdminNavItem {
  id: string;
  moduleKey: AdminModuleKey;
  label: string;
  href: string;
  iconName: string;
  children?: AdminNavChildItem[];
}
