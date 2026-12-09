import { NextResponse } from "next/server";
import { getStrapiBaseUrl } from "@/lib/strapi";
import { ADMIN_JWT_COOKIE, getAdminJwtCookie } from "@/lib/admin/session";

export async function GET() {
  const token = await getAdminJwtCookie();
  if (!token) {
    return NextResponse.json(
      { error: { status: 401, message: "Authentication required." } },
      { status: 401 }
    );
  }

  try {
    const strapiUrl = getStrapiBaseUrl();
    const res = await fetch(`${strapiUrl}/api/admin-dashboard/summary`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    const data = await res.json().catch(() => null);
    if (!res.ok) {
      const response = NextResponse.json(
        data?.error
          ? { error: data.error }
          : { error: { status: res.status, message: "Failed to load dashboard metrics." } },
        { status: res.status }
      );
      if (res.status === 401) {
        response.cookies.set(ADMIN_JWT_COOKIE, "", {
          httpOnly: true,
          sameSite: "lax",
          path: "/",
          maxAge: 0,
        });
      }
      return response;
    }

    return NextResponse.json(data, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: { status: 503, message: "Strapi backend is unreachable." } },
      { status: 503 }
    );
  }
}
