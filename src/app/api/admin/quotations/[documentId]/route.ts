import { NextRequest } from "next/server";
import { proxyAdminRequest } from "@/lib/admin/bff-proxy";

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ documentId: string }> }
) {
  const { documentId } = await context.params;
  const body = await req.json().catch(() => ({}));
  return proxyAdminRequest({
    strapiPath: `admin-portal/quotations/${encodeURIComponent(documentId)}`,
    method: "PUT",
    body,
  });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ documentId: string }> }
) {
  const { documentId } = await context.params;
  return proxyAdminRequest({
    strapiPath: `admin-portal/quotations/${encodeURIComponent(documentId)}`,
    method: "DELETE",
  });
}
