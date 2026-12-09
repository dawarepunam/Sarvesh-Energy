import { NextRequest } from "next/server";
import { proxyAdminRequest } from "@/lib/admin/bff-proxy";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ type: string }> }
) {
  const { type } = await context.params;
  return proxyAdminRequest({
    strapiPath: `admin-portal/single-types/${encodeURIComponent(type)}`,
    method: "GET",
  });
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ type: string }> }
) {
  const { type } = await context.params;
  const body = await req.json().catch(() => ({}));
  const publish = req.nextUrl.searchParams.get("publish") ?? "true";

  return proxyAdminRequest({
    strapiPath: `admin-portal/single-types/${encodeURIComponent(type)}?publish=${encodeURIComponent(publish)}`,
    method: "PUT",
    body,
    revalidateModel: type,
  });
}
