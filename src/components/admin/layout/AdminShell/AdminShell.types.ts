import type { ReactNode } from "react";
import type { AdminUser } from "@/types/admin";

export interface AdminShellProps {
  initialUser: AdminUser;
  children: ReactNode;
}
