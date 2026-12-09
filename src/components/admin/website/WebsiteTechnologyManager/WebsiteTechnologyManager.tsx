"use client";

import { useCallback, useEffect, useState } from "react";
import { Image as ImageIcon, Pencil, Plus, Trash2 } from "lucide-react";
import { getStrapiBaseUrl } from "@/lib/strapi";
import {
  createTechnology,
  deleteTechnology,
  listTechnologies,
  updateTechnology,
} from "@/services/admin/website.service";
import { useToast } from "@/hooks/admin";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { StatusBadge } from "@/components/admin/common/StatusBadge";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { ConfirmDialog } from "@/components/admin/common/ConfirmDialog";
import { MediaPickerModal } from "@/components/admin/media/MediaPickerModal";
import { websiteFormStyles } from "../WebsiteFormShell";
import type { TechnologyFormItem } from "./WebsiteTechnologyManager.types";
import styles from "./WebsiteTechnologyManager.module.scss";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const EMPTY_TECH: TechnologyFormItem = {
  title: "",
  slug: "",
  category: "Solar PV Modules",
  deploymentStatus: "Evaluated",
  summary: "",
  description: "",
  displayOrder: 1,
  featured: true,
  coverImage: null,
};

export function WebsiteTechnologyManager({ readOnly }: { readOnly?: boolean }) {
  const { showToast } = useToast();
  const [items, setItems] = useState<TechnologyFormItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<TechnologyFormItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<TechnologyFormItem | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  const loadList = useCallback(async () => {
    setLoading(true);
    const res = await listTechnologies(search);
    if (res.ok && Array.isArray(res.data?.data)) {
      setItems(res.data.data as unknown as TechnologyFormItem[]);
    }
    setLoading(false);
  }, [search]);

  useEffect(() => {
    void loadList();
  }, [loadList]);

  const handleSave = async () => {
    if (!editing || !editing.title.trim() || !editing.summary.trim()) {
      showToast({
        variant: "warning",
        title: "Validation",
        description: "Title and Summary are required.",
      });
      return;
    }
    setSaving(true);
    const payload = {
      title: editing.title.trim(),
      slug: editing.slug.trim() || slugify(editing.title),
      category: editing.category.trim() || "Solar PV Modules",
      deploymentStatus: editing.deploymentStatus,
      summary: editing.summary.trim(),
      description: editing.description || "",
      displayOrder: Number(editing.displayOrder) || 0,
      featured: Boolean(editing.featured),
      coverImage: editing.coverImage?.id ?? null,
    };

    const res = editing.documentId
      ? await updateTechnology(editing.documentId, payload, true)
      : await createTechnology(payload, true);

    setSaving(false);
    if (!res.ok) {
      showToast({
        variant: "error",
        title: "Save failed",
        description: res.error?.message || "Could not save technology item.",
      });
      return;
    }

    showToast({
      variant: "success",
      title: "Technology saved & published",
      description: "Changes synced to /technology.",
    });
    setEditing(null);
    void loadList();
  };

  const handleDelete = async () => {
    if (!deleteTarget?.documentId) return;
    const res = await deleteTechnology(deleteTarget.documentId);
    setDeleteTarget(null);
    if (!res.ok) {
      showToast({
        variant: "error",
        title: "Delete failed",
        description: res.error?.message || "Could not delete technology.",
      });
      return;
    }
    showToast({ variant: "success", title: "Technology removed" });
    void loadList();
  };

  return (
    <div className={styles.layout}>
      <PageHeader
        eyebrow="05 | Technology Approach"
        title="Technology Stack Management"
        description="Manage evaluated solar PV, power conversion, SCADA, robotic cleaning, and BESS architectures."
        backHref="/admin/website"
        backLabel="Website Management"
        actions={
          !readOnly ? (
            <button
              type="button"
              onClick={() => setEditing({ ...EMPTY_TECH, displayOrder: items.length + 1 })}
              className={styles.addBtn}
            >
              <Plus className="h-4 w-4" />
              <span>Add Technology</span>
            </button>
          ) : null
        }
      />

      <div className={styles.toolbar}>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search technologies..."
          className={styles.searchInput}
        />
      </div>

      {loading ? (
        <LoadingSkeleton variant="cards" rows={4} />
      ) : (
        <div className={styles.grid}>
          {items.map((item) => (
            <article key={item.documentId || item.slug} className={styles.card}>
              <div className={styles.cardTop}>
                <div>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardMeta}>
                    {item.category} · Order #{item.displayOrder}
                  </p>
                </div>
                <StatusBadge label={item.deploymentStatus} tone="forest" />
              </div>

              <p className={styles.cardSummary}>{item.summary}</p>

              {!readOnly ? (
                <div className={styles.cardActions}>
                  <button
                    type="button"
                    onClick={() => setEditing(item)}
                    className={styles.editBtn}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    className={styles.deleteBtn}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      )}

      {editing ? (
        <div className={styles.modalBackdrop} role="dialog" aria-modal="true">
          <div className={styles.modal}>
            <h3 className="m-0 font-display text-lg font-bold text-[#0f1412]">
              {editing.documentId ? `Edit ${editing.title}` : "Add Technology"}
            </h3>

            <div className={websiteFormStyles.mediaRow}>
              {editing.coverImage?.url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={
                    editing.coverImage.url.startsWith("http")
                      ? editing.coverImage.url
                      : `${getStrapiBaseUrl()}${editing.coverImage.url}`
                  }
                  alt={editing.title}
                  className={websiteFormStyles.mediaThumb}
                />
              ) : null}
              <button
                type="button"
                onClick={() => setPickerOpen(true)}
                className={websiteFormStyles.btnSecondary}
              >
                <ImageIcon className="h-4 w-4" />
                <span>Select Cover Image</span>
              </button>
            </div>

            <div className={websiteFormStyles.gridTwo}>
              <div className={websiteFormStyles.field}>
                <label className={websiteFormStyles.label}>Title *</label>
                <input
                  className={websiteFormStyles.input}
                  value={editing.title}
                  onChange={(e) =>
                    setEditing((p) => (p ? { ...p, title: e.target.value } : p))
                  }
                />
              </div>
              <div className={websiteFormStyles.field}>
                <label className={websiteFormStyles.label}>Category *</label>
                <input
                  className={websiteFormStyles.input}
                  value={editing.category}
                  onChange={(e) =>
                    setEditing((p) => (p ? { ...p, category: e.target.value } : p))
                  }
                />
              </div>
              <div className={websiteFormStyles.field}>
                <label className={websiteFormStyles.label}>Status</label>
                <select
                  className={websiteFormStyles.input}
                  value={editing.deploymentStatus}
                  onChange={(e) =>
                    setEditing((p) =>
                      p
                        ? {
                            ...p,
                            deploymentStatus: e.target.value as TechnologyFormItem["deploymentStatus"],
                          }
                        : p
                    )
                  }
                >
                  <option value="Evaluated">Evaluated</option>
                  <option value="Planned">Planned</option>
                  <option value="Under Deployment">Under Deployment</option>
                  <option value="Operational">Operational</option>
                </select>
              </div>
              <div className={websiteFormStyles.field}>
                <label className={websiteFormStyles.label}>Display Order</label>
                <input
                  type="number"
                  className={websiteFormStyles.input}
                  value={editing.displayOrder}
                  onChange={(e) =>
                    setEditing((p) =>
                      p ? { ...p, displayOrder: Number(e.target.value) } : p
                    )
                  }
                />
              </div>
            </div>

            <div className={websiteFormStyles.field}>
              <label className={websiteFormStyles.label}>Summary *</label>
              <textarea
                className={websiteFormStyles.textarea}
                value={editing.summary}
                onChange={(e) =>
                  setEditing((p) => (p ? { ...p, summary: e.target.value } : p))
                }
              />
            </div>

            <div className={websiteFormStyles.field}>
              <label className={websiteFormStyles.label}>Technical Description</label>
              <textarea
                className={websiteFormStyles.textarea}
                value={editing.description || ""}
                onChange={(e) =>
                  setEditing((p) => (p ? { ...p, description: e.target.value } : p))
                }
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className={websiteFormStyles.btnSecondary}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSave()}
                className={websiteFormStyles.btnGold}
              >
                {saving ? "Saving..." : "Save & Publish"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <MediaPickerModal
        open={pickerOpen}
        title="Select Technology Image"
        imagesOnly
        onClose={() => setPickerOpen(false)}
        onSelect={(file) =>
          setEditing((p) => (p ? { ...p, coverImage: { id: file.id, url: file.url } } : p))
        }
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Technology"
        description={`Are you sure you want to delete "${deleteTarget?.title || ""}"?`}
        variant="danger"
        confirmLabel="Delete"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleDelete()}
      />
    </div>
  );
}
