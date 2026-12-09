import { NextRequest } from "next/server";
import { proxyAdminRequest } from "@/lib/admin/bff-proxy";

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ documentId: string }> }
) {
  const { documentId } = await context.params;
  const body = await req.json().catch(() => ({}));
  return proxyAdminRequest({
    strapiPath: `admin-portal/job-applications/${encodeURIComponent(documentId)}`,
    method: "PUT",
    body,
  });
}
