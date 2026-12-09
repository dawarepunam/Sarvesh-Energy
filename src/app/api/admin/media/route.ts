import { NextRequest, NextResponse } from "next/server";
import { getStrapiBaseUrl } from "@/lib/strapi";
import { getAdminJwtCookie } from "@/lib/admin/session";
import { proxyAdminRequest } from "@/lib/admin/bff-proxy";

export async function GET() {
  return proxyAdminRequest({
    strapiPath: "upload/files?sort=createdAt:desc",
    method: "GET",
  });
}

export async function POST(req: NextRequest) {
  const token = await getAdminJwtCookie();
  if (!token) {
    return NextResponse.json(
      { error: { status: 401, message: "Authentication required." } },
      { status: 401 }
    );
  }

  try {
    const formData = await req.formData();
    const res = await fetch(`${getStrapiBaseUrl()}/api/upload`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const data = await res.json().catch(() => null);
    if (!res.ok) {
      return NextResponse.json(
        data?.error
          ? { error: data.error }
          : { error: { status: res.status, message: "Upload failed." } },
        { status: res.status }
      );
    }

    return NextResponse.json(data, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: { status: 503, message: "Upload service unreachable." } },
      { status: 503 }
    );
  }
}
