import { NextRequest, NextResponse } from "next/server";

/* Admin route protection commented out while running in Frontend-only mode.
const ADMIN_JWT_COOKIE = "se_admin_jwt";
...
*/

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
