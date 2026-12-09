import type { AdminApiErrorPayload, AdminApiResult } from "@/types/admin";

function mapStatusMessage(status: number, serverMessage?: string): string {
  if (serverMessage && serverMessage.trim().length > 0) {
    return serverMessage;
  }
  switch (status) {
    case 400:
      return "Please check the highlighted form fields and try again.";
    case 401:
      return "Your session has expired or credentials are invalid. Please sign in again.";
    case 403:
      return "You do not have permission to perform this action.";
    case 404:
      return "The requested record or endpoint was not found.";
    case 429:
      return "Too many requests. Please wait a moment and try again.";
    case 500:
    case 502:
    case 503:
      return "A server error occurred while communicating with Strapi. Please try again shortly.";
    default:
      return "Unexpected error while processing your request.";
  }
}

export async function adminApiFetch<TResponse>(
  path: string,
  init: RequestInit = {}
): Promise<AdminApiResult<TResponse>> {
  try {
    const isFormData =
      typeof FormData !== "undefined" && init.body instanceof FormData;

    const headers: HeadersInit = {
      Accept: "application/json",
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(init.headers || {}),
    };

    const response = await fetch(path, {
      ...init,
      credentials: "same-origin",
      headers,
    });

    const json = (await response.json().catch(() => null)) as
      | (TResponse & AdminApiErrorPayload)
      | null;

    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        error: {
          status: response.status,
          message: mapStatusMessage(response.status, json?.error?.message),
          fieldErrors: json?.error?.details?.fieldErrors,
        },
      };
    }

    return {
      ok: true,
      status: response.status,
      data: (json ?? undefined) as TResponse | undefined,
    };
  } catch {
    return {
      ok: false,
      status: 0,
      error: {
        status: 0,
        message: "Network error: unable to reach the server. Verify your connection.",
      },
    };
  }
}
