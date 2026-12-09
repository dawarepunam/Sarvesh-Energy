import { adminApiFetch } from "@/lib/admin/api-client";
import type { AdminApiResult, DashboardSummaryData } from "@/types/admin";

export async function getAdminDashboardSummary(): Promise<
  AdminApiResult<DashboardSummaryData>
> {
  return adminApiFetch<DashboardSummaryData>("/api/admin/dashboard", {
    method: "GET",
  });
}
