"use client";

import { useCallback, useEffect, useState } from "react";
import { Download, Eye, X } from "lucide-react";
import {
  listAdminApplications,
  updateAdminApplication,
  type AdminJobApplicationRecord,
} from "@/services/admin/career.service";
import { useToast } from "@/hooks/admin";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { StatusBadge } from "@/components/admin/common/StatusBadge";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { EmptyState } from "@/components/admin/common/EmptyState";
import type { ApplicationsManagerClientProps } from "./ApplicationsManagerClient.types";
import styles from "./ApplicationsManagerClient.module.scss";

const APP_STATUSES: AdminJobApplicationRecord["applicationStatus"][] = [
  "Received",
  "Under Review",
  "Shortlisted",
  "Interview",
  "Selected",
  "Rejected",
  "Archived",
];

function statusTone(status: string) {
  if (status === "Selected" || status === "Shortlisted") return "emerald" as const;
  if (status === "Interview" || status === "Under Review") return "gold" as const;
  if (status === "Rejected") return "danger" as const;
  return "charcoal" as const;
}

export function ApplicationsManagerClient({
  initialStatus = "",
}: ApplicationsManagerClientProps) {
  const { showToast } = useToast();
  const [items, setItems] = useState<AdminJobApplicationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState(initialStatus);
  const [selected, setSelected] = useState<AdminJobApplicationRecord | null>(null);
  const [notes, setNotes] = useState("");
  const [nextStatus, setNextStatus] =
    useState<AdminJobApplicationRecord["applicationStatus"]>("Received");
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    const res = await listAdminApplications(statusFilter);
    if (res.ok && Array.isArray(res.data?.data)) {
      setItems(res.data.data);
    } else {
      showToast({
        variant: "error",
        title: "Failed to load applications",
        description: res.error?.message,
      });
    }
    setLoading(false);
  }, [statusFilter, showToast]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const openReview = (app: AdminJobApplicationRecord) => {
    setSelected(app);
    setNextStatus(app.applicationStatus);
    setNotes(app.internalNotes || "");
  };

  const handleUpdate = async () => {
    if (!selected) return;
    setSaving(true);
    const res = await updateAdminApplication(selected.documentId, {
      applicationStatus: nextStatus,
      internalNotes: notes,
    });
    setSaving(false);

    if (!res.ok) {
      showToast({ variant: "error", title: "Update failed", description: res.error?.message });
      return;
    }

    showToast({
      variant: "success",
      title: "Application updated",
      description: `${selected.fullName} marked as ${nextStatus}.`,
    });
    setSelected(null);
    void loadData();
  };

  return (
    <div className={styles.wrap}>
      <PageHeader
        eyebrow="HR & Candidate Pipeline"
        title="Job Applications"
        description="Review candidate details, download protected resumes, shortlist candidates, and record interview outcomes."
        backHref="/admin/careers"
        backLabel="Careers Overview"
      />

      <div className={styles.filterRow}>
        <label className="text-xs font-semibold text-[#5c6b64]">Filter Status:</label>
        <select
          className={styles.input}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Statuses</option>
          {APP_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <LoadingSkeleton variant="table" rows={5} />
      ) : items.length === 0 ? (
        <EmptyState
          title="No candidate applications"
          description="Applications submitted from the public /careers page will appear here securely."
        />
      ) : (
        <div className={styles.tableCard}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Applicant</th>
                <th>Applied Job</th>
                <th>Applied Date</th>
                <th>Resume</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((app) => (
                <tr key={app.documentId}>
                  <td>
                    <strong>{app.fullName}</strong>
                    <div className="text-xs text-[#5c6b64]">
                      {app.email} · {app.phone}
                    </div>
                  </td>
                  <td>{app.job?.title || "General / Closed Role"}</td>
                  <td>{new Date(app.createdAt).toLocaleDateString("en-IN")}</td>
                  <td>
                    <a
                      href={`/api/admin/careers/applications/${encodeURIComponent(
                        app.documentId
                      )}/resume`}
                      className={styles.btnSecondary}
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{app.resumeFileName}</span>
                    </a>
                  </td>
                  <td>
                    <StatusBadge
                      label={app.applicationStatus}
                      tone={statusTone(app.applicationStatus)}
                    />
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => openReview(app)}
                      className={styles.btnSecondary}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Review</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected ? (
        <div className={styles.drawerBackdrop} role="dialog" aria-modal="true">
          <div className={styles.drawer}>
            <div className="flex items-center justify-between border-b border-[#e2ded3] pb-3">
              <div>
                <h3 className="m-0 font-display text-lg font-bold text-[#0f1412]">
                  {selected.fullName}
                </h3>
                <p className="m-0 text-xs text-[#5c6b64]">
                  {selected.job?.title || "Position"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className={styles.btnSecondary}
                aria-label="Close review drawer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2 text-sm">
              <div>
                <strong>Email:</strong> {selected.email}
              </div>
              <div>
                <strong>Phone:</strong> {selected.phone}
              </div>
              {selected.coverLetter ? (
                <div className="rounded bg-[#faf9f6] p-3 text-xs leading-relaxed">
                  <strong>Cover Letter:</strong>
                  <p className="mt-1 mb-0 whitespace-pre-wrap">{selected.coverLetter}</p>
                </div>
              ) : null}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold">Application Status</label>
              <select
                className={styles.input}
                value={nextStatus}
                onChange={(e) =>
                  setNextStatus(
                    e.target.value as AdminJobApplicationRecord["applicationStatus"]
                  )
                }
              >
                {APP_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold">HR / Interview Notes</label>
              <textarea
                className={styles.textarea}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Record shortlisting criteria, interview schedule, or feedback..."
              />
            </div>

            <div className="mt-auto flex justify-end gap-2 pt-3">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className={styles.btnSecondary}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleUpdate()}
                className={styles.btnGold}
              >
                {saving ? "Saving..." : "Save Review"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
