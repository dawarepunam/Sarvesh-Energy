import { NextRequest } from "next/server";
import { proxyAdminRequest } from "@/lib/admin/bff-proxy";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ uid: string; documentId: string }> }
) {
  const { uid, documentId } = await context.params;
  return proxyAdminRequest({
    strapiPath: `admin-portal/collections/${encodeURIComponent(uid)}/${encodeURIComponent(documentId)}`,
    method: "GET",
  });
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ uid: string; documentId: string }> }
) {
  const { uid, documentId } = await context.params;
  const body = await req.json().catch(() => ({}));
  const publishParam = req.nextUrl.searchParams.get("publish");
  const qs = publishParam ? `?publish=${encodeURIComponent(publishParam)}` : "";

  return proxyAdminRequest({
    strapiPath: `admin-portal/collections/${encodeURIComponent(uid)}/${encodeURIComponent(documentId)}${qs}`,
    method: "PUT",
    body,
    revalidateModel: uid,
  });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ uid: string; documentId: string }> }
) {
  const { uid, documentId } = await context.params;
  return proxyAdminRequest({
    strapiPath: `admin-portal/collections/${encodeURIComponent(uid)}/${encodeURIComponent(documentId)}`,
    method: "DELETE",
    revalidateModel: uid,
  });
}
