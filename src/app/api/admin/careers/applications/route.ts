import { NextRequest } from "next/server";
import { proxyAdminRequest } from "@/lib/admin/bff-proxy";

export async function GET(req: NextRequest) {
  const status = req.nextUrl.searchParams.get("status") || "";
  const qs = status ? `?status=${encodeURIComponent(status)}` : "";
  return proxyAdminRequest({
    strapiPath: `admin-portal/job-applications${qs}`,
    method: "GET",
  });
}
