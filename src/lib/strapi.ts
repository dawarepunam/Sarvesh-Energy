import { STATIC_COLLECTIONS, STATIC_SINGLE_TYPES } from "@/data/sarvesh-profile";
import type {
  StrapiCollectionResponse,
  StrapiErrorDetail,
  StrapiResult,
  StrapiSingleResponse,
} from "@/types/strapi";

// Backend Strapi CMS calls are disabled/commented for standalone Frontend-only mode.
// Set NEXT_PUBLIC_ENABLE_CMS=true to re-enable live Strapi backend fetching.
const BACKEND_CMS_ENABLED = process.env.NEXT_PUBLIC_ENABLE_CMS === "true";

const DEFAULT_TIMEOUT_MS = 10000;

export function getStrapiBaseUrl(): string {
  if (typeof window === "undefined") {
    return (
      process.env.STRAPI_URL ||
      process.env.NEXT_PUBLIC_STRAPI_URL ||
      "http://localhost:1337"
    ).replace(/\/+$/, "");
  }

  return (process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337").replace(
    /\/+$/,
    ""
  );
}

function appendQueryParam(params: URLSearchParams, key: string, value: unknown): void {
  if (value === undefined || value === null || value === "") {
    return;
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      appendQueryParam(params, `${key}[${index}]`, item);
    });
    return;
  }

  if (typeof value === "object") {
    Object.entries(value as Record<string, unknown>).forEach(([childKey, childValue]) => {
      appendQueryParam(params, `${key}[${childKey}]`, childValue);
    });
    return;
  }

  params.append(key, String(value));
}

export function buildStrapiQuery(query?: Record<string, unknown>): string {
  if (!query) return "";
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    appendQueryParam(params, key, value);
  });
  const serialized = params.toString();
  return serialized ? `?${serialized}` : "";
}

export interface StrapiRequestOptions {
  query?: Record<string, unknown>;
  tags?: string[];
  revalidate?: number | false;
  timeoutMs?: number;
  cache?: RequestCache;
}

async function requestStrapi<TResponse>(
  endpoint: string,
  options: StrapiRequestOptions = {}
): Promise<TResponse> {
  const baseUrl = getStrapiBaseUrl();
  const queryString = buildStrapiQuery(options.query);
  const url = `${baseUrl}/api/${endpoint.replace(/^\/+/, "")}${queryString}`;

  const headers: HeadersInit = {
    Accept: "application/json",
  };

  if (typeof window === "undefined" && process.env.STRAPI_API_TOKEN) {
    headers.Authorization = `Bearer ${process.env.STRAPI_API_TOKEN}`;
  }

  const controller = new AbortController();
  const timer = setTimeout(
    () => controller.abort(),
    options.timeoutMs ?? DEFAULT_TIMEOUT_MS
  );

  try {
    const fetchInit: RequestInit & {
      next?: { revalidate?: number | false; tags?: string[] };
    } = {
      method: "GET",
      headers,
      signal: controller.signal,
    };

    if (options.cache) {
      fetchInit.cache = options.cache;
    } else if (options.tags || options.revalidate !== undefined) {
      fetchInit.next = {
        ...(options.revalidate !== undefined ? { revalidate: options.revalidate } : {}),
        ...(options.tags ? { tags: options.tags } : {}),
      };
    }

    const response = await fetch(url, fetchInit);
    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      const strapiErr = payload?.error as Partial<StrapiErrorDetail> | undefined;
      const err: StrapiErrorDetail = {
        status: strapiErr?.status ?? response.status,
        name: strapiErr?.name ?? "StrapiRequestError",
        message:
          strapiErr?.message ??
          `Strapi request failed with status ${response.status}`,
        details: strapiErr?.details,
      };
      throw err;
    }

    return payload as TResponse;
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "status" in error &&
      "message" in error
    ) {
      throw error;
    }

    const isAbort = error instanceof Error && error.name === "AbortError";
    const fallbackError: StrapiErrorDetail = {
      status: isAbort ? 504 : 503,
      name: isAbort ? "TimeoutError" : "NetworkError",
      message: isAbort
        ? "Content server request timed out."
        : "Unable to connect to the content server.",
    };
    throw fallbackError;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchSingleType<T>(
  endpoint: string,
  options: StrapiRequestOptions = {}
): Promise<StrapiResult<T>> {
  const key = endpoint.replace(/^\/+/, "");
  if (!BACKEND_CMS_ENABLED) {
    return {
      data: (STATIC_SINGLE_TYPES[key] as T) ?? null,
      error: null,
    };
  }

  try {
    const response = await requestStrapi<StrapiSingleResponse<T>>(endpoint, options);
    return {
      data: response?.data ?? null,
      error: null,
    };
  } catch (error) {
    const detail = error as StrapiErrorDetail;
    // Strapi returns 404 when a Single Type has not yet been created/published in admin.
    if (detail?.status === 404) {
      return { data: null, error: null };
    }
    return {
      data: null,
      error: detail,
    };
  }
}

export async function fetchCollection<T>(
  endpoint: string,
  options: StrapiRequestOptions = {}
): Promise<StrapiResult<T[]>> {
  const key = endpoint.replace(/^\/+/, "");
  if (!BACKEND_CMS_ENABLED) {
    const items = (STATIC_COLLECTIONS[key] as T[] | undefined) ?? [];
    return {
      data: items,
      meta: { pagination: { page: 1, pageSize: items.length, pageCount: 1, total: items.length } },
      error: null,
    };
  }

  try {
    const response = await requestStrapi<StrapiCollectionResponse<T>>(endpoint, options);
    return {
      data: Array.isArray(response?.data) ? response.data : [],
      meta: response?.meta,
      error: null,
    };
  } catch (error) {
    return {
      data: null,
      error: error as StrapiErrorDetail,
    };
  }
}

export async function fetchBySlug<T>(
  endpoint: string,
  slug: string,
  options: StrapiRequestOptions = {}
): Promise<StrapiResult<T>> {
  const key = endpoint.replace(/^\/+/, "");
  if (!BACKEND_CMS_ENABLED) {
    const items = (STATIC_COLLECTIONS[key] as Array<Record<string, unknown>> | undefined) ?? [];
    const found = items.find((item) => item.slug === slug) as T | undefined;
    return {
      data: found ?? null,
      error: null,
    };
  }

  const result = await fetchCollection<T>(endpoint, {
    ...options,
    query: {
      ...(options.query ?? {}),
      filters: {
        ...((options.query?.filters as Record<string, unknown> | undefined) ?? {}),
        slug: { $eq: slug },
      },
      pagination: { page: 1, pageSize: 1 },
    },
  });

  if (result.error) {
    return { data: null, error: result.error };
  }

  return {
    data: result.data?.[0] ?? null,
    error: null,
  };
}
