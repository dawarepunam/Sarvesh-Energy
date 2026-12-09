import type { AdminRoleType } from "@/types/admin";

export interface UsersManagerClientProps {
  currentUserId: number;
  currentRoleType: AdminRoleType;
}
