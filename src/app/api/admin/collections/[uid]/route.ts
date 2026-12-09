import { NextRequest } from "next/server";
import { proxyAdminRequest } from "@/lib/admin/bff-proxy";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ uid: string }> }
) {
  const { uid } = await context.params;
  const search = req.nextUrl.searchParams.get("search") || "";
  const qs = search ? `?search=${encodeURIComponent(search)}` : "";
  return proxyAdminRequest({
    strapiPath: `admin-portal/collections/${encodeURIComponent(uid)}${qs}`,
    method: "GET",
  });
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ uid: string }> }
) {
  const { uid } = await context.params;
  const body = await req.json().catch(() => ({}));
  const publish = req.nextUrl.searchParams.get("publish") ?? "false";

  return proxyAdminRequest({
    strapiPath: `admin-portal/collections/${encodeURIComponent(uid)}?publish=${encodeURIComponent(publish)}`,
    method: "POST",
    body,
    revalidateModel: publish === "true" ? uid : undefined,
  });
}
