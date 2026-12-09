import { adminApiFetch } from "@/lib/admin/api-client";

export interface QuotationLineItem {
  description: string;
  qty: number;
  unitPrice: number;
  lineTotal: number;
}

export interface AdminQuotationRecord {
  documentId: string;
  quotationNumber: string;
  customerName: string;
  customerCompany?: string | null;
  customerEmail?: string | null;
  customerPhone?: string | null;
  serviceTitle: string;
  relatedProject?: { documentId: string; title: string } | null;
  relatedEnquiry?: { documentId: string; fullName: string; email: string } | null;
  lineItems: QuotationLineItem[];
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  totalAmount: number;
  termsAndConditions?: string | null;
  validUntil?: string | null;
  quotationStatus: "Draft" | "Finalized" | "Sent" | "Accepted" | "Expired";
  sentAt?: string | null;
  notes?: string | null;
  createdAt: string;
}

export async function listAdminQuotations() {
  return adminApiFetch<{ data: AdminQuotationRecord[] }>("/api/admin/quotations", {
    method: "GET",
  });
}

export async function createAdminQuotation(payload: Record<string, unknown>) {
  return adminApiFetch<{ data: AdminQuotationRecord }>("/api/admin/quotations", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateAdminQuotation(
  documentId: string,
  payload: Record<string, unknown>
) {
  return adminApiFetch<{ data: AdminQuotationRecord }>(
    `/api/admin/quotations/${encodeURIComponent(documentId)}`,
    { method: "PUT", body: JSON.stringify(payload) }
  );
}

export async function deleteAdminQuotation(documentId: string) {
  return adminApiFetch<{ deleted: boolean }>(
    `/api/admin/quotations/${encodeURIComponent(documentId)}`,
    { method: "DELETE" }
  );
}
