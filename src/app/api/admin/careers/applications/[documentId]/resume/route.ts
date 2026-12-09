import { NextRequest, NextResponse } from "next/server";
import { getStrapiBaseUrl } from "@/lib/strapi";
import { getAdminJwtCookie } from "@/lib/admin/session";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ documentId: string }> }
) {
  const token = await getAdminJwtCookie();
  if (!token) {
    return NextResponse.json({ error: { message: "Authentication required." } }, { status: 401 });
  }

  const { documentId } = await context.params;
  try {
    const res = await fetch(
      `${getStrapiBaseUrl()}/api/job-applications/${encodeURIComponent(documentId)}/resume`,
      {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      }
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: { message: "Resume file unavailable or unauthorized." } },
        { status: res.status }
      );
    }

    const buffer = await res.arrayBuffer();
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": res.headers.get("content-type") || "application/octet-stream",
        "Content-Disposition":
          res.headers.get("content-disposition") || 'attachment; filename="resume.pdf"',
      },
    });
  } catch {
    return NextResponse.json({ error: { message: "Strapi unreachable." } }, { status: 503 });
  }
}
