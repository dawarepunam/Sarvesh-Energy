import { adminApiFetch } from "@/lib/admin/api-client";
import type {
  AdminApiResult,
  AdminSessionState,
  LoginCredentials,
  LoginResponse,
} from "@/types/admin";

export async function loginAdmin(
  credentials: LoginCredentials
): Promise<AdminApiResult<LoginResponse>> {
  return adminApiFetch<LoginResponse>("/api/admin/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

export async function logoutAdmin(): Promise<AdminApiResult<{ loggedOut: boolean }>> {
  return adminApiFetch<{ loggedOut: boolean }>("/api/admin/auth/logout", {
    method: "POST",
  });
}

export async function fetchAdminSession(): Promise<AdminApiResult<AdminSessionState>> {
  return adminApiFetch<AdminSessionState>("/api/admin/auth/session", {
    method: "GET",
  });
}
