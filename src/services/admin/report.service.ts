import { adminApiFetch } from "@/lib/admin/api-client";

export type ReportType = "projects" | "enquiries" | "careers" | "news" | "activity-logs";
export type ReportRange = "all" | "today" | "7d" | "30d" | "custom";

export interface ReportResult {
  type: ReportType;
  range: ReportRange;
  generatedAt: string;
  count: number;
  rows: Array<Record<string, unknown>>;
}

export async function fetchAdminReport(params: {
  type: ReportType;
  range: ReportRange;
  from?: string;
  to?: string;
}) {
  const qs = new URLSearchParams({
    type: params.type,
    range: params.range,
  });
  if (params.from) qs.set("from", params.from);
  if (params.to) qs.set("to", params.to);

  return adminApiFetch<ReportResult>(`/api/admin/reports?${qs.toString()}`, {
    method: "GET",
  });
}
