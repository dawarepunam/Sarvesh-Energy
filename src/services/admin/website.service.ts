import { adminApiFetch } from "@/lib/admin/api-client";

export type WebsiteSingleTypeKey =
  | "global-setting"
  | "home-page"
  | "company"
  | "business-vertical"
  | "development-process"
  | "sustainability"
  | "future-growth"
  | "contact";

export async function getWebsiteSingleType<T = Record<string, unknown>>(
  type: WebsiteSingleTypeKey
) {
  return adminApiFetch<{ data: T | null }>(`/api/admin/website/${type}`, {
    method: "GET",
  });
}

export async function updateWebsiteSingleType<T = Record<string, unknown>>(
  type: WebsiteSingleTypeKey,
  payload: Record<string, unknown>,
  publish = true
) {
  return adminApiFetch<{ data: T }>(
    `/api/admin/website/${type}?publish=${publish ? "true" : "false"}`,
    {
      method: "PUT",
      body: JSON.stringify(payload),
    }
  );
}

export async function listTechnologies(search = "") {
  const qs = search ? `?search=${encodeURIComponent(search)}` : "";
  return adminApiFetch<{ data: Array<Record<string, unknown>> }>(
    `/api/admin/collections/technology${qs}`,
    { method: "GET" }
  );
}

export async function createTechnology(payload: Record<string, unknown>, publish = true) {
  return adminApiFetch<{ data: Record<string, unknown> }>(
    `/api/admin/collections/technology?publish=${publish ? "true" : "false"}`,
    { method: "POST", body: JSON.stringify(payload) }
  );
}

export async function updateTechnology(
  documentId: string,
  payload: Record<string, unknown>,
  publish = true
) {
  return adminApiFetch<{ data: Record<string, unknown> }>(
    `/api/admin/collections/technology/${documentId}?publish=${publish ? "true" : "false"}`,
    { method: "PUT", body: JSON.stringify(payload) }
  );
}

export async function deleteTechnology(documentId: string) {
  return adminApiFetch<{ deleted: boolean }>(
    `/api/admin/collections/technology/${documentId}`,
    { method: "DELETE" }
  );
}
