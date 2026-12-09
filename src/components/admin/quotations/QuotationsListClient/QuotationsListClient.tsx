"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Printer, Trash2 } from "lucide-react";
import {
  deleteAdminQuotation,
  listAdminQuotations,
  updateAdminQuotation,
  type AdminQuotationRecord,
} from "@/services/admin/quotation.service";
import { useToast } from "@/hooks/admin";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { StatusBadge } from "@/components/admin/common/StatusBadge";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { EmptyState } from "@/components/admin/common/EmptyState";
import { ConfirmDialog } from "@/components/admin/common/ConfirmDialog";
import type { QuotationsListClientProps } from "./QuotationsListClient.types";
import styles from "./QuotationsListClient.module.scss";

export function QuotationsListClient({ readOnly }: QuotationsListClientProps) {
  const { showToast } = useToast();
  const [items, setItems] = useState<AdminQuotationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [previewDoc, setPreviewDoc] = useState<AdminQuotationRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminQuotationRecord | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    const res = await listAdminQuotations();
    if (res.ok && Array.isArray(res.data?.data)) {
      setItems(res.data.data);
    } else {
      showToast({
        variant: "error",
        title: "Failed to load quotations",
        description: res.error?.message,
      });
    }
    setLoading(false);
  }, [showToast]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleStatusChange = async (
    qtn: AdminQuotationRecord,
    nextStatus: AdminQuotationRecord["quotationStatus"]
  ) => {
    const res = await updateAdminQuotation(qtn.documentId, {
      quotationStatus: nextStatus,
    });
    if (!res.ok) {
      showToast({ variant: "error", title: "Update failed", description: res.error?.message });
      return;
    }
    showToast({
      variant: nextStatus === "Sent" ? "info" : "success",
      title: `Status set to ${nextStatus}`,
      description:
        nextStatus === "Sent"
          ? "Status recorded. Note: Automated SMTP email delivery is not configured — please export/print PDF to send to the client."
          : "Quotation record updated in Strapi.",
    });
    void loadData();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const res = await deleteAdminQuotation(deleteTarget.documentId);
    setDeleteTarget(null);
    if (!res.ok) {
      showToast({ variant: "error", title: "Delete failed", description: res.error?.message });
      return;
    }
    showToast({ variant: "success", title: "Quotation deleted" });
    void loadData();
  };

  return (
    <div className={styles.wrap}>
      <PageHeader
        eyebrow="Commercial Proposals"
        title="Quotation Management"
        description="Create itemized renewable energy quotations, export printable PDF proposals, and track commercial approval statuses."
        actions={
          !readOnly ? (
            <Link href="/admin/quotations/new" className={styles.addBtn}>
              <Plus className="h-4 w-4" />
              <span>Create Quotation</span>
            </Link>
          ) : null
        }
      />

      {loading ? (
        <LoadingSkeleton variant="table" rows={4} />
      ) : items.length === 0 ? (
        <EmptyState
          title="No quotations created yet"
          description="Create your first commercial quotation linked to a customer enquiry or project."
          action={
            !readOnly ? (
              <Link href="/admin/quotations/new" className={styles.addBtn}>
                <Plus className="h-4 w-4" />
                <span>Create Quotation</span>
              </Link>
            ) : undefined
          }
        />
      ) : (
        <div className={styles.tableCard}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Quotation #</th>
                <th>Customer</th>
                <th>Project / Service</th>
                <th>Total (incl. Tax)</th>
                <th>Valid Until</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((q) => (
                <tr key={q.documentId}>
                  <td>
                    <strong className="font-mono text-[#0c291e]">{q.quotationNumber}</strong>
                  </td>
                  <td>
                    <div>{q.customerName}</div>
                    <span className="text-xs text-[#5c6b64]">
                      {q.customerCompany || q.customerEmail || "—"}
                    </span>
                  </td>
                  <td>{q.serviceTitle}</td>
                  <td className="font-mono font-semibold">
                    ₹{Number(q.totalAmount || 0).toLocaleString("en-IN")}
                  </td>
                  <td>{q.validUntil || "—"}</td>
                  <td>
                    {!readOnly ? (
                      <select
                        value={q.quotationStatus}
                        onChange={(e) =>
                          void handleStatusChange(
                            q,
                            e.target.value as AdminQuotationRecord["quotationStatus"]
                          )
                        }
                        className="rounded border border-[#e2ded3] bg-[#faf9f6] px-2 py-1 text-xs font-semibold"
                      >
                        <option value="Draft">Draft</option>
                        <option value="Finalized">Finalized</option>
                        <option value="Sent">Sent (Manual)</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Expired">Expired</option>
                      </select>
                    ) : (
                      <StatusBadge label={q.quotationStatus} tone="gold" />
                    )}
                  </td>
                  <td>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPreviewDoc(q)}
                        className={styles.btnSecondary}
                      >
                        <Printer className="h-3.5 w-3.5" />
                        <span>PDF / Print</span>
                      </button>
                      {!readOnly ? (
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(q)}
                          className={styles.btnDanger}
                          aria-label={`Delete ${q.quotationNumber}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {previewDoc ? (
        <div className={styles.printOverlay} role="dialog" aria-modal="true">
          <div className={styles.printSheet}>
            <div className={`mb-6 flex justify-end gap-2 ${styles.noPrint}`}>
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded bg-[#0c291e] px-4 py-2 text-sm font-semibold text-[#faf9f6]"
              >
                Print / Save as PDF
              </button>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="rounded border border-[#e2ded3] px-4 py-2 text-sm font-semibold"
              >
                Close
              </button>
            </div>

            <div className="border-b-2 border-[#0c291e] pb-4">
              <h2 className="m-0 font-display text-xl font-bold text-[#0c291e]">
                SARVESH ENERGY PRIVATE LTD.
              </h2>
              <p className="mt-1 text-xs text-[#5c6b64]">
                111/14, Sanmati Co-Op Housing Society, Agarkar Nagar, Pune – 411001,
                Maharashtra, India | contact@sarveshenergy.in | +91 9552533333
              </p>
            </div>

            <div className="my-5 flex flex-wrap justify-between gap-4 text-sm">
              <div>
                <p className="text-xs font-bold uppercase text-[#5c6b64]">Prepared For</p>
                <p className="font-bold">{previewDoc.customerName}</p>
                {previewDoc.customerCompany ? <p>{previewDoc.customerCompany}</p> : null}
                {previewDoc.customerEmail ? <p>{previewDoc.customerEmail}</p> : null}
              </div>
              <div className="text-right">
                <p className="font-mono font-bold text-[#0c291e]">
                  {previewDoc.quotationNumber}
                </p>
                <p>Service: {previewDoc.serviceTitle}</p>
                {previewDoc.validUntil ? <p>Valid Until: {previewDoc.validUntil}</p> : null}
              </div>
            </div>

            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#e2ded3] bg-[#f2f0ea] text-left">
                  <th className="p-2.5">Description</th>
                  <th className="p-2.5 text-right">Qty</th>
                  <th className="p-2.5 text-right">Unit Price (₹)</th>
                  <th className="p-2.5 text-right">Line Total (₹)</th>
                </tr>
              </thead>
              <tbody>
                {previewDoc.lineItems.map((row, idx) => (
                  <tr key={idx} className="border-b border-[#f2f0ea]">
                    <td className="p-2.5">{row.description}</td>
                    <td className="p-2.5 text-right font-mono">{row.qty}</td>
                    <td className="p-2.5 text-right font-mono">
                      {Number(row.unitPrice).toLocaleString("en-IN")}
                    </td>
                    <td className="p-2.5 text-right font-mono">
                      {Number(row.lineTotal).toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-4 ml-auto max-w-xs space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-mono">
                  ₹{Number(previewDoc.subtotal).toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Tax ({previewDoc.taxRate}%):</span>
                <span className="font-mono">
                  ₹{Number(previewDoc.taxAmount).toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#0c291e] pt-1 font-bold text-[#0c291e]">
                <span>Total:</span>
                <span className="font-mono">
                  ₹{Number(previewDoc.totalAmount).toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            {previewDoc.termsAndConditions ? (
              <div className="mt-6 border-t border-[#e2ded3] pt-4 text-xs text-[#33403a]">
                <strong>Terms &amp; Conditions:</strong>
                <p className="mt-1 whitespace-pre-wrap">{previewDoc.termsAndConditions}</p>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Quotation"
        description={`Delete quotation "${deleteTarget?.quotationNumber || ""}" permanently?`}
        variant="danger"
        confirmLabel="Delete"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleDelete()}
      />
    </div>
  );
}
