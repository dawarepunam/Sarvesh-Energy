import { adminApiFetch } from "@/lib/admin/api-client";

export interface AdminJobRecord {
  documentId: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  employmentType: "Full-Time" | "Part-Time" | "Contract" | "Internship";
  experienceLevel?: string | null;
  summary: string;
  description: string;
  responsibilities?: string | null;
  requirements?: string | null;
  skills?: string | null;
  openings?: number | null;
  applicationDeadline?: string | null;
  isOpen: boolean;
  publicationState?: "published" | "draft";
  updatedAt?: string;
}

export interface AdminJobApplicationRecord {
  documentId: string;
  fullName: string;
  email: string;
  phone: string;
  coverLetter?: string | null;
  resumeFileName: string;
  applicationStatus:
    | "Received"
    | "Under Review"
    | "Shortlisted"
    | "Interview"
    | "Selected"
    | "Rejected"
    | "Archived";
  internalNotes?: string | null;
  job?: { documentId: string; title: string; department?: string } | null;
  createdAt: string;
}

export async function listAdminJobs() {
  return adminApiFetch<{ data: AdminJobRecord[] }>("/api/admin/collections/job", {
    method: "GET",
  });
}

export async function createAdminJob(payload: Record<string, unknown>, publish = true) {
  return adminApiFetch<{ data: AdminJobRecord }>(
    `/api/admin/collections/job?publish=${publish ? "true" : "false"}`,
    { method: "POST", body: JSON.stringify(payload) }
  );
}

export async function updateAdminJob(
  documentId: string,
  payload: Record<string, unknown>,
  publish?: boolean
) {
  const qs = publish !== undefined ? `?publish=${publish ? "true" : "false"}` : "";
  return adminApiFetch<{ data: AdminJobRecord }>(
    `/api/admin/collections/job/${encodeURIComponent(documentId)}${qs}`,
    { method: "PUT", body: JSON.stringify(payload) }
  );
}

export async function deleteAdminJob(documentId: string) {
  return adminApiFetch<{ deleted: boolean }>(
    `/api/admin/collections/job/${encodeURIComponent(documentId)}`,
    { method: "DELETE" }
  );
}

export async function listAdminApplications(status = "") {
  const qs = status ? `?status=${encodeURIComponent(status)}` : "";
  return adminApiFetch<{ data: AdminJobApplicationRecord[] }>(
    `/api/admin/careers/applications${qs}`,
    { method: "GET" }
  );
}

export async function updateAdminApplication(
  documentId: string,
  payload: Record<string, unknown>
) {
  return adminApiFetch<{ data: AdminJobApplicationRecord }>(
    `/api/admin/careers/applications/${encodeURIComponent(documentId)}`,
    { method: "PUT", body: JSON.stringify(payload) }
  );
}
