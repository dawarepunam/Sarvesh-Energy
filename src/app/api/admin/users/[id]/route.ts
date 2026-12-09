import { NextRequest } from "next/server";
import { proxyAdminRequest } from "@/lib/admin/bff-proxy";

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await req.json().catch(() => ({}));
  return proxyAdminRequest({
    strapiPath: `admin-portal/users/${encodeURIComponent(id)}`,
    method: "PUT",
    body,
  });
}
