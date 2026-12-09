import { adminApiFetch } from "@/lib/admin/api-client";

export interface AdminMediaFile {
  id: number;
  documentId?: string;
  name: string;
  alternativeText?: string | null;
  caption?: string | null;
  width?: number | null;
  height?: number | null;
  ext?: string | null;
  mime: string;
  size: number;
  url: string;
  createdAt: string;
}

export async function listAdminMedia() {
  return adminApiFetch<AdminMediaFile[]>("/api/admin/media", { method: "GET" });
}

export async function uploadAdminMedia(files: File[]) {
  const formData = new FormData();
  for (const file of files) {
    formData.append("files", file);
  }
  return adminApiFetch<AdminMediaFile[]>("/api/admin/media", {
    method: "POST",
    body: formData,
  });
}

export async function deleteAdminMedia(id: number) {
  return adminApiFetch<Record<string, unknown>>(`/api/admin/media/${id}`, {
    method: "DELETE",
  });
}
