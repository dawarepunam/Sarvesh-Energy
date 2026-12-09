import { NextRequest } from "next/server";
import { proxyAdminRequest } from "@/lib/admin/bff-proxy";

export async function GET(req: NextRequest) {
  const qs = req.nextUrl.searchParams.toString();
  return proxyAdminRequest({
    strapiPath: `admin-portal/reports${qs ? `?${qs}` : ""}`,
    method: "GET",
  });
}
