import { adminApiFetch } from "@/lib/admin/api-client";

export interface AdminActivityLogRecord {
  documentId: string;
  actorEmail: string;
  actorName?: string;
  actorRole?: string;
  action: string;
  module: string;
  recordTitle?: string;
  recordDocumentId?: string;
  summary?: string;
  createdAt: string;
}

export interface AdminSettingsStatus {
  databaseClient: string;
  smtpConfigured: boolean;
  emailProviderStatus: string;
  jwtManagement: string;
  sessionTransport: string;
  publicSelfRegistration: string;
  rolesCount: number;
}

export async function listActivityLogs(moduleFilter = "") {
  const qs = moduleFilter ? `?module=${encodeURIComponent(moduleFilter)}` : "";
  return adminApiFetch<{ data: AdminActivityLogRecord[] }>(
    `/api/admin/activity-logs${qs}`,
    { method: "GET" }
  );
}

export async function getAdminSettingsStatus() {
  return adminApiFetch<AdminSettingsStatus>("/api/admin/settings", {
    method: "GET",
  });
}
