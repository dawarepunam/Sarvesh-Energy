import { NextRequest } from "next/server";
import { proxyAdminRequest } from "@/lib/admin/bff-proxy";

export async function POST(
  _req: NextRequest,
  context: { params: Promise<{ uid: string; documentId: string }> }
) {
  const { uid, documentId } = await context.params;
  return proxyAdminRequest({
    strapiPath: `admin-portal/collections/${encodeURIComponent(uid)}/${encodeURIComponent(documentId)}/unpublish`,
    method: "POST",
    revalidateModel: uid,
  });
}
