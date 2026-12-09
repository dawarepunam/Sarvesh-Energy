import type { AdminUser } from "@/types/admin";

export interface AdminHeaderProps {
  user: AdminUser;
  pathname: string;
  loggingOut: boolean;
  onOpenMobileNav: () => void;
  onLogout: () => void;
}
