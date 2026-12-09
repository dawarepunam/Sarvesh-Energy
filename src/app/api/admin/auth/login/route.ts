import { NextRequest, NextResponse } from "next/server";
import { getStrapiBaseUrl } from "@/lib/strapi";
import {
  ADMIN_JWT_COOKIE,
  ADMIN_SESSION_DEFAULT_MAX_AGE_SECONDS,
  decodeJwtExpirySeconds,
} from "@/lib/admin/session";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => null)) as
      | { email?: unknown; password?: unknown }
      | null;

    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json(
        { error: { status: 400, message: "Email and password are required." } },
        { status: 400 }
      );
    }

    const strapiUrl = getStrapiBaseUrl();
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };

    const forwardedFor = request.headers.get("x-forwarded-for");
    if (forwardedFor) {
      headers["x-forwarded-for"] = forwardedFor;
    }

    const strapiRes = await fetch(`${strapiUrl}/api/admin-auth/login`, {
      method: "POST",
      headers,
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });

    const data = (await strapiRes.json().catch(() => null)) as {
      jwt?: string;
      expiresAt?: string;
      user?: unknown;
      error?: { status?: number; message?: string; details?: unknown };
    } | null;

    if (!strapiRes.ok || !data?.jwt || !data?.user) {
      return NextResponse.json(
        data?.error
          ? { error: data.error }
          : { error: { status: strapiRes.status, message: "Invalid email or password." } },
        { status: strapiRes.status || 401 }
      );
    }

    const expUnix = decodeJwtExpirySeconds(data.jwt);
    const computedMaxAge = expUnix
      ? Math.max(60, expUnix - Math.floor(Date.now() / 1000))
      : ADMIN_SESSION_DEFAULT_MAX_AGE_SECONDS;

    const response = NextResponse.json(
      {
        user: data.user,
        expiresAt: data.expiresAt,
      },
      { status: 200 }
    );

    response.cookies.set(ADMIN_JWT_COOKIE, data.jwt, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: computedMaxAge,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: { status: 503, message: "Authentication service unavailable." } },
      { status: 503 }
    );
  }
}
