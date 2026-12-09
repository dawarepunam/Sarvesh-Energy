"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { FileSpreadsheet, Mail, Phone, Save } from "lucide-react";
import {
  getAdminEnquiry,
  updateAdminEnquiry,
  type AdminEnquiryRecord,
} from "@/services/admin/enquiry.service";
import { useToast } from "@/hooks/admin";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { StatusBadge } from "@/components/admin/common/StatusBadge";
import type { EnquiryDetailClientProps } from "./EnquiryDetailClient.types";
import styles from "./EnquiryDetailClient.module.scss";

const WORKFLOW_STATUSES = [
  "New",
  "Contacted",
  "Qualified",
  "Quotation Sent",
  "Follow-up",
  "Converted",
  "Closed",
  "In Review",
  "Responded",
  "Archived",
];

export function EnquiryDetailClient({ documentId, readOnly }: EnquiryDetailClientProps) {
  const { showToast } = useToast();
  const [enquiry, setEnquiry] = useState<AdminEnquiryRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [status, setStatus] = useState("New");
  const [assignedTo, setAssignedTo] = useState("");
  const [followUpDate, setFollowUpDate] = useState("");
  const [internalNotes, setInternalNotes] = useState("");
  const [logChannel, setLogChannel] = useState("Email");
  const [logNote, setLogNote] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    const res = await getAdminEnquiry(documentId);
    if (res.ok && res.data?.data) {
      const e = res.data.data;
      setEnquiry(e);
      setStatus(e.enquiryStatus || "New");
      setAssignedTo(e.assignedTo || "");
      setFollowUpDate(e.followUpDate || "");
      setInternalNotes(e.internalNotes || "");
    } else {
      showToast({
        variant: "error",
        title: "Enquiry unavailable",
        description: res.error?.message,
      });
    }
    setLoading(false);
  }, [documentId, showToast]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleSave = async () => {
    setSaving(true);
    const payload: Record<string, unknown> = {
      enquiryStatus: status,
      assignedTo,
      followUpDate: followUpDate || null,
      internalNotes,
    };

    if (logNote.trim()) {
      payload.newCommunicationEntry = {
        channel: logChannel,
        note: logNote.trim(),
      };
    }

    const res = await updateAdminEnquiry(documentId, payload);
    setSaving(false);

    if (!res.ok || !res.data?.data) {
      showToast({
        variant: "error",
        title: "Update failed",
        description: res.error?.message || "Could not update enquiry.",
      });
      return;
    }

    setEnquiry(res.data.data);
    setLogNote("");
    showToast({
      variant: "success",
      title: "Enquiry updated",
      description: `Workflow status stored as ${status}.`,
    });
  };

  if (loading) return <LoadingSkeleton variant="block" />;
  if (!enquiry) return null;

  const history = Array.isArray(enquiry.communicationHistory)
    ? enquiry.communicationHistory
    : [];

  return (
    <div className={styles.wrap}>
      <PageHeader
        eyebrow={`Ref: ${enquiry.documentId}`}
        title={enquiry.fullName}
        description={`${enquiry.enquiryCategory} · ${enquiry.subject}`}
        backHref="/admin/enquiries"
        backLabel="All Enquiries"
        actions={
          <div className="flex flex-wrap gap-2">
            <a href={`mailto:${enquiry.email}`} className={styles.btnSecondary}>
              <Mail className="h-4 w-4" />
              <span>Email</span>
            </a>
            <a href={`tel:${enquiry.phone}`} className={styles.btnSecondary}>
              <Phone className="h-4 w-4" />
              <span>Call</span>
            </a>
            <Link
              href={`/admin/quotations/new?enquiryId=${encodeURIComponent(enquiry.documentId)}&name=${encodeURIComponent(enquiry.fullName)}&email=${encodeURIComponent(enquiry.email)}&company=${encodeURIComponent(enquiry.companyName || "")}&service=${encodeURIComponent(enquiry.subject)}`}
              className={styles.btnPrimary}
            >
              <FileSpreadsheet className="h-4 w-4" />
              <span>Create Quotation</span>
            </Link>
            {!readOnly ? (
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSave()}
                className={styles.btnGold}
              >
                <Save className="h-4 w-4" />
                <span>{saving ? "Saving..." : "Save Workflow"}</span>
              </button>
            ) : null}
          </div>
        }
      />

      <div className={styles.grid}>
        <section className={styles.card}>
          <div className="flex items-center justify-between">
            <h3 className={styles.sectionTitle}>Customer &amp; Enquiry Details</h3>
            <StatusBadge label={enquiry.enquiryStatus || "New"} tone="gold" />
          </div>

          <div className={styles.metaGrid}>
            <div>
              <div className={styles.metaLabel}>Company</div>
              <div className={styles.metaVal}>{enquiry.companyName || "—"}</div>
            </div>
            <div>
              <div className={styles.metaLabel}>Email</div>
              <div className={styles.metaVal}>{enquiry.email}</div>
            </div>
            <div>
              <div className={styles.metaLabel}>Phone</div>
              <div className={styles.metaVal}>{enquiry.phone}</div>
            </div>
            <div>
              <div className={styles.metaLabel}>Related Project</div>
              <div className={styles.metaVal}>
                {enquiry.relatedProject?.title || "General / None"}
              </div>
            </div>
          </div>

          <div className={styles.field}>
            <span className={styles.label}>Submitted Message</span>
            <div className={styles.messageBox}>{enquiry.message}</div>
          </div>

          <h3 className={styles.sectionTitle}>Communication History ({history.length})</h3>
          {history.length === 0 ? (
            <p className="text-sm text-[#5c6b64]">No communication log entries yet.</p>
          ) : (
            <div className={styles.historyList}>
              {history.map((h, i) => (
                <div key={i} className={styles.historyItem}>
                  <div className="flex items-center justify-between text-xs text-[#5c6b64]">
                    <strong>
                      {h.channel} · {h.author}
                    </strong>
                    <span>{new Date(h.timestamp).toLocaleString("en-IN")}</span>
                  </div>
                  <p className="mt-1 mb-0 text-[#0f1412]">{h.note}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className={styles.card}>
          <h3 className={styles.sectionTitle}>Status Workflow &amp; Follow-Up</h3>

          <div className={styles.field}>
            <label className={styles.label}>Workflow Status</label>
            <select
              className={styles.input}
              value={status}
              disabled={readOnly}
              onChange={(e) => setStatus(e.target.value)}
            >
              {WORKFLOW_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Assigned Owner</label>
            <input
              className={styles.input}
              placeholder="e.g. Commercial Team / Name"
              value={assignedTo}
              disabled={readOnly}
              onChange={(e) => setAssignedTo(e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Follow-up Date</label>
            <input
              type="date"
              className={styles.input}
              value={followUpDate}
              disabled={readOnly}
              onChange={(e) => setFollowUpDate(e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Internal Notes</label>
            <textarea
              className={styles.textarea}
              value={internalNotes}
              disabled={readOnly}
              onChange={(e) => setInternalNotes(e.target.value)}
            />
          </div>

          {!readOnly ? (
            <>
              <h3 className={styles.sectionTitle}>Log New Communication</h3>
              <div className={styles.field}>
                <label className={styles.label}>Channel</label>
                <select
                  className={styles.input}
                  value={logChannel}
                  onChange={(e) => setLogChannel(e.target.value)}
                >
                  <option value="Email">Email</option>
                  <option value="Phone">Phone Call</option>
                  <option value="Meeting">Meeting</option>
                  <option value="Internal">Internal Update</option>
                </select>
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Communication Note</label>
                <textarea
                  className={styles.textarea}
                  placeholder="Add summary of call/email sent to customer..."
                  value={logNote}
                  onChange={(e) => setLogNote(e.target.value)}
                />
              </div>
            </>
          ) : null}
        </section>
      </div>
    </div>
  );
}
