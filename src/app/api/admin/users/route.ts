import { NextRequest } from "next/server";
import { proxyAdminRequest } from "@/lib/admin/bff-proxy";

export async function GET() {
  return proxyAdminRequest({
    strapiPath: "admin-portal/users",
    method: "GET",
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  return proxyAdminRequest({
    strapiPath: "admin-portal/users",
    method: "POST",
    body,
  });
}
