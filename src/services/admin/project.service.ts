import { adminApiFetch } from "@/lib/admin/api-client";

export interface AdminProjectRecord {
  documentId: string;
  title: string;
  slug: string;
  projectType: "Solar" | "Wind" | "Hybrid" | "Energy Storage";
  location: string;
  stateRegion?: string | null;
  capacityLabel: string;
  projectStatus: "Proposed" | "Under Development" | "In Progress" | "Operational";
  summary: string;
  description?: string | null;
  featured?: boolean;
  latitude?: number | null;
  longitude?: number | null;
  heroImage?: { id: number; url: string; name?: string } | null;
  specifications?: Array<{ label: string; value: string; unit?: string | null }>;
  highlights?: Array<{ title: string; metric?: string | null; description: string; iconName?: string | null }>;
  publicationState?: "published" | "draft";
  updatedAt?: string;
}

export async function listAdminProjects(search = "") {
  const qs = search ? `?search=${encodeURIComponent(search)}` : "";
  return adminApiFetch<{ data: AdminProjectRecord[]; total: number }>(
    `/api/admin/collections/project${qs}`,
    { method: "GET" }
  );
}

export async function getAdminProject(documentId: string) {
  return adminApiFetch<{ data: AdminProjectRecord }>(
    `/api/admin/collections/project/${encodeURIComponent(documentId)}`,
    { method: "GET" }
  );
}

export async function createAdminProject(
  payload: Record<string, unknown>,
  publish = false
) {
  return adminApiFetch<{ data: AdminProjectRecord }>(
    `/api/admin/collections/project?publish=${publish ? "true" : "false"}`,
    { method: "POST", body: JSON.stringify(payload) }
  );
}

export async function updateAdminProject(
  documentId: string,
  payload: Record<string, unknown>,
  publish?: boolean
) {
  const qs = publish !== undefined ? `?publish=${publish ? "true" : "false"}` : "";
  return adminApiFetch<{ data: AdminProjectRecord }>(
    `/api/admin/collections/project/${encodeURIComponent(documentId)}${qs}`,
    { method: "PUT", body: JSON.stringify(payload) }
  );
}

export async function publishAdminProject(documentId: string) {
  return adminApiFetch<{ published: boolean }>(
    `/api/admin/collections/project/${encodeURIComponent(documentId)}/publish`,
    { method: "POST" }
  );
}

export async function unpublishAdminProject(documentId: string) {
  return adminApiFetch<{ unpublished: boolean }>(
    `/api/admin/collections/project/${encodeURIComponent(documentId)}/unpublish`,
    { method: "POST" }
  );
}

export async function deleteAdminProject(documentId: string) {
  return adminApiFetch<{ deleted: boolean }>(
    `/api/admin/collections/project/${encodeURIComponent(documentId)}`,
    { method: "DELETE" }
  );
}
