import { NextRequest } from "next/server";
import { proxyAdminRequest } from "@/lib/admin/bff-proxy";

export async function GET(req: NextRequest) {
  const mod = req.nextUrl.searchParams.get("module") || "";
  const qs = mod ? `?module=${encodeURIComponent(mod)}` : "";
  return proxyAdminRequest({
    strapiPath: `admin-portal/activity-logs${qs}`,
    method: "GET",
  });
}
