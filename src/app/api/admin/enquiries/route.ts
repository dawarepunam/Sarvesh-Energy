import { NextRequest } from "next/server";
import { proxyAdminRequest } from "@/lib/admin/bff-proxy";

export async function GET(req: NextRequest) {
  const status = req.nextUrl.searchParams.get("status") || "";
  const search = req.nextUrl.searchParams.get("search") || "";
  const params = new URLSearchParams();
  if (status) params.set("status", status);
  if (search) params.set("search", search);
  const qs = params.toString() ? `?${params.toString()}` : "";

  return proxyAdminRequest({
    strapiPath: `admin-portal/enquiries${qs}`,
    method: "GET",
  });
}
