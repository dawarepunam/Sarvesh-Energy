import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { CACHE_TAGS, STRAPI_MODEL_TO_TAGS } from "@/lib/cache";
import { getStrapiBaseUrl } from "@/lib/strapi";
import { ADMIN_JWT_COOKIE, getAdminJwtCookie } from "./session";

export function triggerPublicRevalidation(modelKey?: string) {
  try {
    const tags = modelKey
      ? STRAPI_MODEL_TO_TAGS[modelKey] ?? Object.values(CACHE_TAGS)
      : Object.values(CACHE_TAGS);

    for (const tag of tags) {
      revalidateTag(tag, "max");
    }
    revalidatePath("/", "layout");
  } catch {
    // Revalidation outside active request contexts is safely ignored.
  }
}

export async function proxyAdminRequest(options: {
  strapiPath: string;
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  revalidateModel?: string;
}): Promise<NextResponse> {
  const token = await getAdminJwtCookie();
  if (!token) {
    return NextResponse.json(
      { error: { status: 401, message: "Authentication required." } },
      { status: 401 }
    );
  }

  try {
    const strapiUrl = getStrapiBaseUrl();
    const method = options.method || "GET";
    const headers: HeadersInit = {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
      ...(options.body !== undefined ? { "Content-Type": "application/json" } : {}),
    };

    const res = await fetch(`${strapiUrl}/api/${options.strapiPath.replace(/^\/+/, "")}`, {
      method,
      headers,
      ...(options.body !== undefined ? { body: JSON.stringify(options.body) } : {}),
      cache: "no-store",
    });

    const data = await res.json().catch(() => null);
    if (!res.ok) {
      const errRes = NextResponse.json(
        data?.error
          ? { error: data.error }
          : { error: { status: res.status, message: "Strapi request failed." } },
        { status: res.status }
      );
      if (res.status === 401) {
        errRes.cookies.set(ADMIN_JWT_COOKIE, "", {
          httpOnly: true,
          sameSite: "lax",
          path: "/",
          maxAge: 0,
        });
      }
      return errRes;
    }

    if (options.revalidateModel && method !== "GET") {
      triggerPublicRevalidation(options.revalidateModel);
    }

    return NextResponse.json(data ?? {}, { status: res.status });
  } catch {
    return NextResponse.json(
      { error: { status: 503, message: "Strapi backend is unreachable." } },
      { status: 503 }
    );
  }
}
