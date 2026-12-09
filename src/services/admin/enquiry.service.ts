import { adminApiFetch } from "@/lib/admin/api-client";

export interface CommunicationHistoryItem {
  timestamp: string;
  author: string;
  channel: string;
  note: string;
}

export interface AdminEnquiryRecord {
  documentId: string;
  fullName: string;
  companyName?: string | null;
  email: string;
  phone: string;
  enquiryCategory: string;
  subject: string;
  message: string;
  enquiryStatus: string;
  assignedTo?: string | null;
  followUpDate?: string | null;
  internalNotes?: string | null;
  communicationHistory?: CommunicationHistoryItem[] | null;
  relatedProject?: { documentId: string; title: string; slug: string } | null;
  sourcePage?: string | null;
  createdAt: string;
  updatedAt: string;
}

export async function listAdminEnquiries(params?: { status?: string; search?: string }) {
  const qs = new URLSearchParams();
  if (params?.status) qs.set("status", params.status);
  if (params?.search) qs.set("search", params.search);
  const query = qs.toString() ? `?${qs.toString()}` : "";
  return adminApiFetch<{ data: AdminEnquiryRecord[] }>(`/api/admin/enquiries${query}`, {
    method: "GET",
  });
}

export async function getAdminEnquiry(documentId: string) {
  return adminApiFetch<{ data: AdminEnquiryRecord }>(
    `/api/admin/enquiries/${encodeURIComponent(documentId)}`,
    { method: "GET" }
  );
}

export async function updateAdminEnquiry(
  documentId: string,
  payload: Record<string, unknown>
) {
  return adminApiFetch<{ data: AdminEnquiryRecord }>(
    `/api/admin/enquiries/${encodeURIComponent(documentId)}`,
    { method: "PUT", body: JSON.stringify(payload) }
  );
}
