import type { AdminUser } from "@/types/admin";

export interface DashboardClientProps {
  user: AdminUser;
  forbiddenAlert?: boolean;
}
