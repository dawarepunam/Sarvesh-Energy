import type { AdminModuleKey, AdminNavItem, AdminRoleType, AdminUser } from "@/types/admin";

export const ADMIN_ROLE_LABELS: Record<AdminRoleType, string> = {
  super_admin: "Super Admin",
  admin: "Admin",
  content_manager: "Content Manager",
  project_manager: "Project Manager",
  hr_manager: "HR Manager",
  viewer: "Viewer",
};

export const ROLE_ALLOWED_MODULES: Record<AdminRoleType, AdminModuleKey[]> = {
  super_admin: [
    "dashboard",
    "website",
    "projects",
    "enquiries",
    "quotations",
    "careers",
    "news",
    "media",
    "users",
    "reports",
    "settings",
    "activity_logs",
  ],
  admin: [
    "dashboard",
    "website",
    "projects",
    "enquiries",
    "quotations",
    "careers",
    "news",
    "media",
    "users",
    "reports",
    "settings",
    "activity_logs",
  ],
  content_manager: ["dashboard", "website", "news", "media"],
  project_manager: ["dashboard", "projects", "media", "reports"],
  hr_manager: ["dashboard", "careers", "reports"],
  viewer: ["dashboard", "website", "projects", "news", "media", "reports"],
};

export const ADMIN_NAVIGATION_ITEMS: AdminNavItem[] = [
  {
    id: "dashboard",
    moduleKey: "dashboard",
    label: "Dashboard",
    href: "/admin/dashboard",
    iconName: "layout-dashboard",
  },
  {
    id: "website",
    moduleKey: "website",
    label: "Website Management",
    href: "/admin/website",
    iconName: "globe",
    children: [
      { label: "Overview", href: "/admin/website" },
      { label: "Home Page", href: "/admin/website/home" },
      { label: "Company & Governance", href: "/admin/website/company" },
      { label: "Directors & Promoters", href: "/admin/website/directors" },
      { label: "Business Verticals", href: "/admin/website/verticals" },
      { label: "Technology Stack", href: "/admin/website/technology" },
      { label: "Sustainability", href: "/admin/website/sustainability" },
      { label: "Contact & Footer", href: "/admin/website/contact" },
    ],
  },
  {
    id: "projects",
    moduleKey: "projects",
    label: "Projects",
    href: "/admin/projects",
    iconName: "folder-kanban",
  },
  {
    id: "enquiries",
    moduleKey: "enquiries",
    label: "Enquiries",
    href: "/admin/enquiries",
    iconName: "inbox",
  },
  {
    id: "quotations",
    moduleKey: "quotations",
    label: "Quotations",
    href: "/admin/quotations",
    iconName: "file-spreadsheet",
  },
  {
    id: "careers",
    moduleKey: "careers",
    label: "Careers & HR",
    href: "/admin/careers",
    iconName: "briefcase",
    children: [
      { label: "Overview", href: "/admin/careers" },
      { label: "Job Openings", href: "/admin/careers/jobs" },
      { label: "Applications", href: "/admin/careers/applications" },
    ],
  },
  {
    id: "news",
    moduleKey: "news",
    label: "News & Updates",
    href: "/admin/news",
    iconName: "newspaper",
  },
  {
    id: "media",
    moduleKey: "media",
    label: "Media Library",
    href: "/admin/media",
    iconName: "images",
  },
  {
    id: "users",
    moduleKey: "users",
    label: "Users & Roles",
    href: "/admin/users",
    iconName: "users",
  },
  {
    id: "reports",
    moduleKey: "reports",
    label: "Reports & Analytics",
    href: "/admin/reports",
    iconName: "bar-chart-3",
  },
  {
    id: "settings",
    moduleKey: "settings",
    label: "Settings",
    href: "/admin/settings",
    iconName: "settings",
  },
  {
    id: "activity-logs",
    moduleKey: "activity_logs",
    label: "Activity Logs",
    href: "/admin/activity-logs",
    iconName: "history",
  },
];

export function canAccessAdminModule(
  user: AdminUser | null | undefined,
  moduleKey: AdminModuleKey
): boolean {
  if (!user) return false;
  if (Array.isArray(user.allowedModules) && user.allowedModules.length > 0) {
    return user.allowedModules.includes(moduleKey);
  }
  const allowed = ROLE_ALLOWED_MODULES[user.role.type] ?? [];
  return allowed.includes(moduleKey);
}

export function getVisibleAdminNavigation(
  user: AdminUser | null | undefined
): AdminNavItem[] {
  return ADMIN_NAVIGATION_ITEMS.filter((item) =>
    canAccessAdminModule(user, item.moduleKey)
  );
}

export function resolveModuleTitle(pathname: string): {
  title: string;
  section: string;
} {
  for (const item of ADMIN_NAVIGATION_ITEMS) {
    if (item.children) {
      for (const child of item.children) {
        if (pathname === child.href) {
          return { title: child.label, section: item.label };
        }
      }
    }
    if (pathname === item.href || pathname.startsWith(`${item.href}/`)) {
      return { title: item.label, section: "Sarvesh Energy Admin" };
    }
  }
  return { title: "Admin Portal", section: "Sarvesh Energy" };
}
