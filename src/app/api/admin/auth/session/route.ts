import { NextResponse } from "next/server";
import { ADMIN_JWT_COOKIE, getServerAdminSession } from "@/lib/admin/session";

export async function GET() {
  const user = await getServerAdminSession();

  if (!user) {
    const response = NextResponse.json(
      { authenticated: false, user: null },
      { status: 401 }
    );
    response.cookies.set(ADMIN_JWT_COOKIE, "", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 0,
    });
    return response;
  }

  return NextResponse.json({ authenticated: true, user }, { status: 200 });
}
