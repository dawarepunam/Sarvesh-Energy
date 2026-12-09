import { adminApiFetch } from "@/lib/admin/api-client";

export interface AdminNewsRecord {
  documentId: string;
  title: string;
  slug: string;
  category:
    | "Company Update"
    | "Project Milestone"
    | "Sustainability"
    | "Industry Insight"
    | "Press Release";
  publishedDate: string;
  authorName?: string | null;
  summary: string;
  content: string;
  featured: boolean;
  coverImage?: { id: number; url: string; name?: string } | null;
  publicationState?: "published" | "draft";
}

export async function listAdminNews(search = "") {
  const qs = search ? `?search=${encodeURIComponent(search)}` : "";
  return adminApiFetch<{ data: AdminNewsRecord[] }>(
    `/api/admin/collections/news${qs}`,
    { method: "GET" }
  );
}

export async function createAdminNews(payload: Record<string, unknown>, publish = false) {
  return adminApiFetch<{ data: AdminNewsRecord }>(
    `/api/admin/collections/news?publish=${publish ? "true" : "false"}`,
    { method: "POST", body: JSON.stringify(payload) }
  );
}

export async function updateAdminNews(
  documentId: string,
  payload: Record<string, unknown>,
  publish?: boolean
) {
  const qs = publish !== undefined ? `?publish=${publish ? "true" : "false"}` : "";
  return adminApiFetch<{ data: AdminNewsRecord }>(
    `/api/admin/collections/news/${encodeURIComponent(documentId)}${qs}`,
    { method: "PUT", body: JSON.stringify(payload) }
  );
}

export async function publishAdminNews(documentId: string) {
  return adminApiFetch<{ published: boolean }>(
    `/api/admin/collections/news/${encodeURIComponent(documentId)}/publish`,
    { method: "POST" }
  );
}

export async function unpublishAdminNews(documentId: string) {
  return adminApiFetch<{ unpublished: boolean }>(
    `/api/admin/collections/news/${encodeURIComponent(documentId)}/unpublish`,
    { method: "POST" }
  );
}

export async function deleteAdminNews(documentId: string) {
  return adminApiFetch<{ deleted: boolean }>(
    `/api/admin/collections/news/${encodeURIComponent(documentId)}`,
    { method: "DELETE" }
  );
}
