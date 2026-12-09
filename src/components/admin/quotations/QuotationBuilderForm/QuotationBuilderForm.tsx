"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { listAdminProjects, type AdminProjectRecord } from "@/services/admin/project.service";
import { createAdminQuotation } from "@/services/admin/quotation.service";
import { useToast } from "@/hooks/admin";
import { PageHeader } from "@/components/admin/common/PageHeader";
import type { QuotationBuilderFormProps } from "./QuotationBuilderForm.types";
import styles from "./QuotationBuilderForm.module.scss";

export function QuotationBuilderForm({
  initialEnquiryId,
  initialName = "",
  initialEmail = "",
  initialCompany = "",
  initialService = "",
}: QuotationBuilderFormProps) {
  const router = useRouter();
  const { showToast } = useToast();

  const [projects, setProjects] = useState<AdminProjectRecord[]>([]);
  const [saving, setSaving] = useState(false);

  const [quotationNumber, setQuotationNumber] = useState(
    `SE-QTN-${new Date().getFullYear()}-${String(Date.now()).slice(-4)}`
  );
  const [customerName, setCustomerName] = useState(initialName);
  const [customerCompany, setCustomerCompany] = useState(initialCompany);
  const [customerEmail, setCustomerEmail] = useState(initialEmail);
  const [customerPhone, setCustomerPhone] = useState("");
  const [serviceTitle, setServiceTitle] = useState(initialService);
  const [relatedProject, setRelatedProject] = useState("");
  const [taxRate, setTaxRate] = useState(18);
  const [validUntil, setValidUntil] = useState("");
  const [termsAndConditions, setTermsAndConditions] = useState(
    "1. Validity subject to technical and statutory assessments.\n2. Applicable taxes as per prevailing government norms."
  );
  const [lineItems, setLineItems] = useState<
    Array<{ description: string; qty: number; unitPrice: number }>
  >([{ description: "", qty: 1, unitPrice: 0 }]);

  useEffect(() => {
    void listAdminProjects().then((res) => {
      if (res.ok && Array.isArray(res.data?.data)) {
        setProjects(res.data.data);
      }
    });
  }, []);

  const subtotal = lineItems.reduce(
    (sum, item) => sum + (Number(item.qty) || 0) * (Number(item.unitPrice) || 0),
    0
  );
  const taxAmount = (subtotal * (Number(taxRate) || 0)) / 100;
  const totalAmount = subtotal + taxAmount;

  const handleSubmit = async (status: "Draft" | "Finalized") => {
    if (!customerName.trim() || !serviceTitle.trim()) {
      showToast({
        variant: "warning",
        title: "Validation required",
        description: "Customer Name and Project / Service Title are required.",
      });
      return;
    }

    const validItems = lineItems.filter((i) => i.description.trim().length > 0);
    if (validItems.length === 0) {
      showToast({
        variant: "warning",
        title: "Line item required",
        description: "Add at least one itemized cost description.",
      });
      return;
    }

    setSaving(true);
    const res = await createAdminQuotation({
      quotationNumber: quotationNumber.trim(),
      customerName: customerName.trim(),
      customerCompany: customerCompany.trim() || undefined,
      customerEmail: customerEmail.trim() || undefined,
      customerPhone: customerPhone.trim() || undefined,
      serviceTitle: serviceTitle.trim(),
      relatedProject: relatedProject || undefined,
      relatedEnquiry: initialEnquiryId || undefined,
      lineItems: validItems,
      taxRate,
      validUntil: validUntil || undefined,
      termsAndConditions,
      quotationStatus: status,
    });
    setSaving(false);

    if (!res.ok) {
      showToast({
        variant: "error",
        title: "Failed to save quotation",
        description: res.error?.message,
      });
      return;
    }

    showToast({
      variant: "success",
      title: `Quotation ${status}`,
      description: `Saved ${quotationNumber} to Strapi.`,
    });
    router.push("/admin/quotations");
  };

  return (
    <div className={styles.wrap}>
      <PageHeader
        eyebrow="Commercial Proposal Builder"
        title="Create Quotation"
        description="Build itemized commercial proposals with tax calculation and printable PDF export."
        backHref="/admin/quotations"
        backLabel="All Quotations"
        actions={
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSubmit("Draft")}
              className={styles.btnSecondary}
            >
              <Save className="h-4 w-4" />
              <span>Save Draft</span>
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSubmit("Finalized")}
              className={styles.btnGold}
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              <span>Finalize Quotation</span>
            </button>
          </div>
        }
      />

      <section className={styles.card}>
        <h3 className={styles.sectionTitle}>Customer &amp; Scope Details</h3>
        <div className={styles.gridTwo}>
          <div className={styles.field}>
            <label className={styles.label}>Quotation Number *</label>
            <input
              className={styles.input}
              value={quotationNumber}
              onChange={(e) => setQuotationNumber(e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Project / Service Title *</label>
            <input
              className={styles.input}
              value={serviceTitle}
              onChange={(e) => setServiceTitle(e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Customer Full Name *</label>
            <input
              className={styles.input}
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Customer Organization</label>
            <input
              className={styles.input}
              value={customerCompany}
              onChange={(e) => setCustomerCompany(e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Customer Email</label>
            <input
              type="email"
              className={styles.input}
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Customer Phone</label>
            <input
              className={styles.input}
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Linked Project (Optional)</label>
            <select
              className={styles.input}
              value={relatedProject}
              onChange={(e) => setRelatedProject(e.target.value)}
            >
              <option value="">None</option>
              {projects.map((p) => (
                <option key={p.documentId} value={p.documentId}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Validity Date</label>
            <input
              type="date"
              className={styles.input}
              value={validUntil}
              onChange={(e) => setValidUntil(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className={styles.card}>
        <div className="flex items-center justify-between">
          <h3 className="m-0 font-display text-base font-bold text-[#0f1412]">
            Cost Breakdown ({lineItems.length})
          </h3>
          <button
            type="button"
            onClick={() =>
              setLineItems((p) => [...p, { description: "", qty: 1, unitPrice: 0 }])
            }
            className={styles.btnSecondary}
          >
            <Plus className="h-4 w-4" />
            <span>Add Line Item</span>
          </button>
        </div>

        {lineItems.map((item, idx) => (
          <div key={idx} className={styles.itemRow}>
            <input
              className={styles.input}
              placeholder="Item / Scope Description *"
              value={item.description}
              onChange={(e) =>
                setLineItems((p) =>
                  p.map((row, i) =>
                    i === idx ? { ...row, description: e.target.value } : row
                  )
                )
              }
            />
            <input
              type="number"
              min={1}
              className={styles.input}
              placeholder="Qty"
              value={item.qty}
              onChange={(e) =>
                setLineItems((p) =>
                  p.map((row, i) => (i === idx ? { ...row, qty: Number(e.target.value) } : row))
                )
              }
            />
            <input
              type="number"
              min={0}
              className={styles.input}
              placeholder="Unit Price (₹)"
              value={item.unitPrice}
              onChange={(e) =>
                setLineItems((p) =>
                  p.map((row, i) =>
                    i === idx ? { ...row, unitPrice: Number(e.target.value) } : row
                  )
                )
              }
            />
            <button
              type="button"
              disabled={lineItems.length <= 1}
              onClick={() => setLineItems((p) => p.filter((_, i) => i !== idx))}
              className={styles.btnSecondary}
              aria-label="Remove item"
            >
              <Trash2 className="h-4 w-4 text-[#b91c1c]" />
            </button>
          </div>
        ))}

        <div className={styles.gridTwo}>
          <div className={styles.field}>
            <label className={styles.label}>Tax Rate (%)</label>
            <input
              type="number"
              min={0}
              max={100}
              className={styles.input}
              value={taxRate}
              onChange={(e) => setTaxRate(Number(e.target.value))}
            />
          </div>
          <div className={styles.summaryBox}>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span className="font-mono">₹{subtotal.toLocaleString("en-IN")}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Tax ({taxRate}%)</span>
              <span className="font-mono">₹{taxAmount.toLocaleString("en-IN")}</span>
            </div>
            <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
              <span>Grand Total</span>
              <span className="font-mono">₹{totalAmount.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Terms &amp; Conditions</label>
          <textarea
            className={styles.textarea}
            value={termsAndConditions}
            onChange={(e) => setTermsAndConditions(e.target.value)}
          />
        </div>
      </section>
    </div>
  );
}
