import { NextRequest, NextResponse } from "next/server";
import { getStrapiBaseUrl } from "@/lib/strapi";
import { ADMIN_JWT_COOKIE } from "@/lib/admin/session";

export async function POST(request: NextRequest) {
  const token = request.cookies.get(ADMIN_JWT_COOKIE)?.value;

  if (token) {
    try {
      const strapiUrl = getStrapiBaseUrl();
      await fetch(`${strapiUrl}/api/admin-auth/logout`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });
    } catch {
      // Clear local HttpOnly session cookie even if backend is unreachable.
    }
  }

  const response = NextResponse.json({ loggedOut: true }, { status: 200 });
  response.cookies.set(ADMIN_JWT_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  return response;
}
