"use client";

import { useCallback, useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import {
  createAdminJob,
  deleteAdminJob,
  listAdminJobs,
  updateAdminJob,
  type AdminJobRecord,
} from "@/services/admin/career.service";
import { useToast } from "@/hooks/admin";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { StatusBadge } from "@/components/admin/common/StatusBadge";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { ConfirmDialog } from "@/components/admin/common/ConfirmDialog";
import type { JobsManagerClientProps } from "./JobsManagerClient.types";
import styles from "./JobsManagerClient.module.scss";

function slugify(val: string): string {
  return val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const EMPTY_JOB: Partial<AdminJobRecord> = {
  title: "",
  slug: "",
  department: "Engineering",
  location: "Pune, Maharashtra",
  employmentType: "Full-Time",
  experienceLevel: "3+ Years",
  openings: 1,
  applicationDeadline: "",
  summary: "",
  description: "",
  responsibilities: "",
  requirements: "",
  skills: "",
  isOpen: true,
};

export function JobsManagerClient({ readOnly }: JobsManagerClientProps) {
  const { showToast } = useToast();
  const [jobs, setJobs] = useState<AdminJobRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<AdminJobRecord> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminJobRecord | null>(null);

  const loadJobs = useCallback(async () => {
    setLoading(true);
    const res = await listAdminJobs();
    if (res.ok && Array.isArray(res.data?.data)) {
      setJobs(res.data.data);
    } else {
      showToast({ variant: "error", title: "Failed to load jobs", description: res.error?.message });
    }
    setLoading(false);
  }, [showToast]);

  useEffect(() => {
    void loadJobs();
  }, [loadJobs]);

  const handleSave = async (publish: boolean) => {
    if (!editing?.title?.trim() || !editing.summary?.trim() || !editing.description?.trim()) {
      showToast({
        variant: "warning",
        title: "Required fields missing",
        description: "Title, Summary, and Job Description are required.",
      });
      return;
    }

    setSaving(true);
    const payload = {
      title: editing.title.trim(),
      slug: editing.slug?.trim() || slugify(editing.title),
      department: editing.department?.trim() || "Engineering",
      location: editing.location?.trim() || "India",
      employmentType: editing.employmentType || "Full-Time",
      experienceLevel: editing.experienceLevel || "",
      openings: Number(editing.openings) || 1,
      applicationDeadline: editing.applicationDeadline || null,
      summary: editing.summary.trim(),
      description: editing.description.trim(),
      responsibilities: editing.responsibilities || "",
      requirements: editing.requirements || "",
      skills: editing.skills || "",
      isOpen: editing.isOpen !== false,
    };

    const res = editing.documentId
      ? await updateAdminJob(editing.documentId, payload, publish)
      : await createAdminJob(payload, publish);
    setSaving(false);

    if (!res.ok) {
      showToast({ variant: "error", title: "Save failed", description: res.error?.message });
      return;
    }

    showToast({
      variant: "success",
      title: publish ? "Job published" : "Saved as draft",
      description: "Public /careers openings synchronized.",
    });
    setEditing(null);
    void loadJobs();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const res = await deleteAdminJob(deleteTarget.documentId);
    setDeleteTarget(null);
    if (!res.ok) {
      showToast({ variant: "error", title: "Delete failed", description: res.error?.message });
      return;
    }
    showToast({ variant: "success", title: "Job deleted" });
    void loadJobs();
  };

  return (
    <div className={styles.wrap}>
      <PageHeader
        eyebrow="Careers & Recruitment"
        title="Job Openings Management"
        description="Add, edit, publish, or close open roles synchronized with the public /careers portal."
        backHref="/admin/careers"
        backLabel="Careers Overview"
        actions={
          !readOnly ? (
            <button
              type="button"
              onClick={() => setEditing({ ...EMPTY_JOB })}
              className={styles.addBtn}
            >
              <Plus className="h-4 w-4" />
              <span>Add Job</span>
            </button>
          ) : null
        }
      />

      {loading ? (
        <LoadingSkeleton variant="table" rows={4} />
      ) : (
        <div className={styles.tableCard}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Role Title</th>
                <th>Department</th>
                <th>Location &amp; Type</th>
                <th>Openings / Deadline</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job.documentId}>
                  <td>
                    <strong>{job.title}</strong>
                    <div className="text-xs text-[#5c6b64]">{job.experienceLevel || "—"}</div>
                  </td>
                  <td>{job.department}</td>
                  <td>
                    <div>{job.location}</div>
                    <span className="text-xs text-[#5c6b64]">{job.employmentType}</span>
                  </td>
                  <td>
                    <div>{job.openings ?? 1} opening(s)</div>
                    <span className="text-xs text-[#5c6b64]">
                      {job.applicationDeadline || "No deadline"}
                    </span>
                  </td>
                  <td>
                    <div className="flex flex-wrap gap-1">
                      <StatusBadge
                        label={job.publicationState === "published" ? "Published" : "Draft"}
                        tone={job.publicationState === "published" ? "forest" : "charcoal"}
                      />
                      <StatusBadge
                        label={job.isOpen ? "Accepting" : "Closed"}
                        tone={job.isOpen ? "emerald" : "danger"}
                      />
                    </div>
                  </td>
                  <td>
                    {!readOnly ? (
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setEditing(job)}
                          className={styles.btnSecondary}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(job)}
                          className={styles.btnDanger}
                          aria-label={`Delete ${job.title}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing ? (
        <div className={styles.modalBackdrop} role="dialog" aria-modal="true">
          <div className={styles.modal}>
            <h3 className="m-0 font-display text-lg font-bold text-[#0f1412]">
              {editing.documentId ? `Edit ${editing.title}` : "Create Job Opening"}
            </h3>

            <div className={styles.gridTwo}>
              <input
                className={styles.input}
                placeholder="Job Title *"
                value={editing.title || ""}
                onChange={(e) => setEditing((p) => (p ? { ...p, title: e.target.value } : p))}
              />
              <input
                className={styles.input}
                placeholder="Department *"
                value={editing.department || ""}
                onChange={(e) =>
                  setEditing((p) => (p ? { ...p, department: e.target.value } : p))
                }
              />
              <input
                className={styles.input}
                placeholder="Location *"
                value={editing.location || ""}
                onChange={(e) =>
                  setEditing((p) => (p ? { ...p, location: e.target.value } : p))
                }
              />
              <select
                className={styles.input}
                value={editing.employmentType || "Full-Time"}
                onChange={(e) =>
                  setEditing((p) =>
                    p
                      ? {
                          ...p,
                          employmentType: e.target.value as AdminJobRecord["employmentType"],
                        }
                      : p
                  )
                }
              >
                <option value="Full-Time">Full-Time</option>
                <option value="Part-Time">Part-Time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
              <input
                className={styles.input}
                placeholder="Experience Level (e.g. 5+ Years)"
                value={editing.experienceLevel || ""}
                onChange={(e) =>
                  setEditing((p) => (p ? { ...p, experienceLevel: e.target.value } : p))
                }
              />
              <input
                type="number"
                min={1}
                className={styles.input}
                placeholder="Openings"
                value={editing.openings ?? 1}
                onChange={(e) =>
                  setEditing((p) => (p ? { ...p, openings: Number(e.target.value) } : p))
                }
              />
              <input
                type="date"
                className={styles.input}
                value={editing.applicationDeadline || ""}
                onChange={(e) =>
                  setEditing((p) =>
                    p ? { ...p, applicationDeadline: e.target.value } : p
                  )
                }
              />
              <select
                className={styles.input}
                value={editing.isOpen !== false ? "open" : "closed"}
                onChange={(e) =>
                  setEditing((p) => (p ? { ...p, isOpen: e.target.value === "open" } : p))
                }
              >
                <option value="open">Open for Applications</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            <textarea
              className={styles.textarea}
              placeholder="Short Summary *"
              value={editing.summary || ""}
              onChange={(e) => setEditing((p) => (p ? { ...p, summary: e.target.value } : p))}
            />
            <textarea
              className={styles.textarea}
              placeholder="Full Job Description *"
              value={editing.description || ""}
              onChange={(e) =>
                setEditing((p) => (p ? { ...p, description: e.target.value } : p))
              }
            />
            <textarea
              className={styles.textarea}
              placeholder="Responsibilities"
              value={editing.responsibilities || ""}
              onChange={(e) =>
                setEditing((p) => (p ? { ...p, responsibilities: e.target.value } : p))
              }
            />
            <textarea
              className={styles.textarea}
              placeholder="Key Skills & Requirements"
              value={editing.skills || ""}
              onChange={(e) => setEditing((p) => (p ? { ...p, skills: e.target.value } : p))}
            />

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className={styles.btnSecondary}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSave(false)}
                className={styles.btnSecondary}
              >
                Save Draft
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSave(true)}
                className={styles.addBtn}
              >
                {saving ? "Saving..." : "Save & Publish"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Job"
        description={`Delete "${deleteTarget?.title || ""}" permanently?`}
        variant="danger"
        confirmLabel="Delete"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleDelete()}
      />
    </div>
  );
}
