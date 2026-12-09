import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getStrapiBaseUrl } from "@/lib/strapi";
import type { AdminModuleKey, AdminUser } from "@/types/admin";
import { canAccessAdminModule } from "./rbac";

export const ADMIN_JWT_COOKIE = "se_admin_jwt";
export const ADMIN_SESSION_DEFAULT_MAX_AGE_SECONDS = 8 * 60 * 60;

export function decodeJwtExpirySeconds(token: string): number | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const payload = JSON.parse(
      Buffer.from(parts[1], "base64url").toString("utf8")
    ) as { exp?: unknown };
    return typeof payload.exp === "number" ? payload.exp : null;
  } catch {
    return null;
  }
}

export function isJwtExpired(token: string): boolean {
  const exp = decodeJwtExpirySeconds(token);
  if (!exp) return false;
  return exp * 1000 <= Date.now();
}

export async function getAdminJwtCookie(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_JWT_COOKIE)?.value;
  if (!token || isJwtExpired(token)) {
    return null;
  }
  return token;
}

export async function verifyAdminTokenWithStrapi(
  token: string
): Promise<AdminUser | null> {
  if (!token || isJwtExpired(token)) {
    return null;
  }

  try {
    const strapiUrl = getStrapiBaseUrl();
    const response = await fetch(`${strapiUrl}/api/admin-auth/me`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    const body = (await response.json().catch(() => null)) as {
      user?: AdminUser;
    } | null;

    return body?.user ?? null;
  } catch {
    return null;
  }
}

export async function getServerAdminSession(): Promise<AdminUser | null> {
  const token = await getAdminJwtCookie();
  if (!token) {
    return null;
  }
  return verifyAdminTokenWithStrapi(token);
}

export async function requireAdminSession(
  requiredModule?: AdminModuleKey
): Promise<AdminUser> {
  const user = await getServerAdminSession();
  if (!user) {
    redirect("/admin/login?expired=1");
  }

  if (requiredModule && !canAccessAdminModule(user, requiredModule)) {
    redirect("/admin/dashboard?forbidden=1");
  }

  return user;
}
