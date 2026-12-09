import { adminApiFetch } from "@/lib/admin/api-client";
import type { AdminRoleType } from "@/types/admin";

export interface AdminManagedUser {
  id: number;
  documentId?: string;
  username: string;
  email: string;
  confirmed: boolean;
  blocked: boolean;
  createdAt: string;
  role: { id: number; name: string; type: AdminRoleType } | null;
}

export interface AdminRoleDefinition {
  id: number;
  name: string;
  type: AdminRoleType;
  description?: string;
  permissionCount: number;
}

export async function listAdminUsers() {
  return adminApiFetch<{
    users: AdminManagedUser[];
    roles: AdminRoleDefinition[];
  }>("/api/admin/users", { method: "GET" });
}

export async function createAdminUser(payload: {
  username: string;
  email: string;
  password: string;
  roleId: number;
}) {
  return adminApiFetch<{ user: AdminManagedUser }>("/api/admin/users", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateAdminUser(
  id: number,
  payload: {
    username?: string;
    roleId?: number;
    blocked?: boolean;
    password?: string;
  }
) {
  return adminApiFetch<{ user: AdminManagedUser }>(`/api/admin/users/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}
