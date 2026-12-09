"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink, Image as ImageIcon, Pencil, Plus, Trash2 } from "lucide-react";
import { getStrapiBaseUrl } from "@/lib/strapi";
import {
  createAdminNews,
  deleteAdminNews,
  listAdminNews,
  publishAdminNews,
  unpublishAdminNews,
  updateAdminNews,
  type AdminNewsRecord,
} from "@/services/admin/news.service";
import { useToast } from "@/hooks/admin";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { StatusBadge } from "@/components/admin/common/StatusBadge";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { ConfirmDialog } from "@/components/admin/common/ConfirmDialog";
import { MediaPickerModal } from "@/components/admin/media/MediaPickerModal";
import type { NewsManagerClientProps } from "./NewsManagerClient.types";
import styles from "./NewsManagerClient.module.scss";

function slugify(val: string): string {
  return val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const EMPTY_NEWS: Partial<AdminNewsRecord> = {
  title: "",
  slug: "",
  category: "Company Update",
  publishedDate: new Date().toISOString().slice(0, 10),
  authorName: "Sarvesh Energy Corporate Communications",
  summary: "",
  content: "",
  featured: false,
  coverImage: null,
};

export function NewsManagerClient({ readOnly }: NewsManagerClientProps) {
  const { showToast } = useToast();
  const [articles, setArticles] = useState<AdminNewsRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Partial<AdminNewsRecord> | null>(null);
  const [saving, setSaving] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminNewsRecord | null>(null);

  const loadList = useCallback(async () => {
    setLoading(true);
    const res = await listAdminNews(search);
    if (res.ok && Array.isArray(res.data?.data)) {
      setArticles(res.data.data);
    }
    setLoading(false);
  }, [search]);

  useEffect(() => {
    void loadList();
  }, [loadList]);

  const handleSave = async (publish: boolean) => {
    if (!editing?.title?.trim() || !editing.summary?.trim() || !editing.content?.trim()) {
      showToast({
        variant: "warning",
        title: "Required fields missing",
        description: "Title, Short Description, and Full Article are required.",
      });
      return;
    }

    setSaving(true);
    const payload = {
      title: editing.title.trim(),
      slug: editing.slug?.trim() || slugify(editing.title),
      category: editing.category || "Company Update",
      publishedDate: editing.publishedDate || new Date().toISOString().slice(0, 10),
      authorName: editing.authorName || "",
      summary: editing.summary.trim(),
      content: editing.content.trim(),
      featured: Boolean(editing.featured),
      coverImage: editing.coverImage?.id ?? null,
    };

    const res = editing.documentId
      ? await updateAdminNews(editing.documentId, payload, publish)
      : await createAdminNews(payload, publish);
    setSaving(false);

    if (!res.ok) {
      showToast({ variant: "error", title: "Save failed", description: res.error?.message });
      return;
    }

    showToast({
      variant: "success",
      title: publish ? "Article published" : "Draft saved",
      description: "Public /news cache has been revalidated.",
    });
    setEditing(null);
    void loadList();
  };

  const togglePublish = async (item: AdminNewsRecord) => {
    const isPub = item.publicationState === "published";
    const res = isPub
      ? await unpublishAdminNews(item.documentId)
      : await publishAdminNews(item.documentId);
    if (!res.ok) {
      showToast({ variant: "error", title: "Failed", description: res.error?.message });
      return;
    }
    showToast({
      variant: "success",
      title: isPub ? "Moved to Draft" : "Published",
    });
    void loadList();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const res = await deleteAdminNews(deleteTarget.documentId);
    setDeleteTarget(null);
    if (!res.ok) {
      showToast({ variant: "error", title: "Delete failed", description: res.error?.message });
      return;
    }
    showToast({ variant: "success", title: "Article deleted" });
    void loadList();
  };

  return (
    <div className={styles.wrap}>
      <PageHeader
        eyebrow="Corporate Communications"
        title="News & Updates Management"
        description="Author, preview, publish, unpublish, and manage corporate news articles on /news."
        actions={
          !readOnly ? (
            <button
              type="button"
              onClick={() => setEditing({ ...EMPTY_NEWS })}
              className={styles.addBtn}
            >
              <Plus className="h-4 w-4" />
              <span>Add News Article</span>
            </button>
          ) : null
        }
      />

      <div className={styles.toolbar}>
        <input
          type="search"
          className={styles.input}
          style={{ maxWidth: 320 }}
          placeholder="Search news title or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <LoadingSkeleton variant="table" rows={4} />
      ) : (
        <div className={styles.tableCard}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Headline</th>
                <th>Category</th>
                <th>Author</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {articles.map((item) => (
                <tr key={item.documentId}>
                  <td>
                    <strong>{item.title}</strong>
                    <div className="font-mono text-xs text-[#5c6b64]">/{item.slug}</div>
                  </td>
                  <td>{item.category}</td>
                  <td>{item.authorName || "—"}</td>
                  <td>{item.publishedDate}</td>
                  <td>
                    <StatusBadge
                      label={item.publicationState === "published" ? "Published" : "Draft"}
                      tone={item.publicationState === "published" ? "emerald" : "charcoal"}
                    />
                  </td>
                  <td>
                    <div className="flex flex-wrap gap-1.5">
                      {item.publicationState === "published" ? (
                        <Link
                          href={`/news/${item.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.btnSecondary}
                          title="Preview Public Article"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      ) : null}
                      {!readOnly ? (
                        <>
                          <button
                            type="button"
                            onClick={() => setEditing(item)}
                            className={styles.btnSecondary}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => void togglePublish(item)}
                            className={styles.btnSecondary}
                          >
                            {item.publicationState === "published" ? "Unpublish" : "Publish"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(item)}
                            className={styles.btnDanger}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </>
                      ) : null}
                    </div>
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
              {editing.documentId ? "Edit News Article" : "New News Article"}
            </h3>

            <div className="flex flex-wrap items-center gap-3">
              {editing.coverImage?.url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={
                    editing.coverImage.url.startsWith("http")
                      ? editing.coverImage.url
                      : `${getStrapiBaseUrl()}${editing.coverImage.url}`
                  }
                  alt={editing.title || "Cover"}
                  className={styles.thumb}
                />
              ) : null}
              <button
                type="button"
                onClick={() => setPickerOpen(true)}
                className={styles.btnSecondary}
              >
                <ImageIcon className="h-4 w-4" />
                <span>Select Featured Image</span>
              </button>
            </div>

            <div className={styles.gridTwo}>
              <input
                className={styles.input}
                placeholder="Article Title *"
                value={editing.title || ""}
                onChange={(e) => {
                  const val = e.target.value;
                  setEditing((p) =>
                    p
                      ? {
                          ...p,
                          title: val,
                          ...(p.documentId ? {} : { slug: slugify(val) }),
                        }
                      : p
                  );
                }}
              />
              <input
                className={styles.input}
                placeholder="Slug *"
                value={editing.slug || ""}
                onChange={(e) => setEditing((p) => (p ? { ...p, slug: e.target.value } : p))}
              />
              <select
                className={styles.input}
                value={editing.category || "Company Update"}
                onChange={(e) =>
                  setEditing((p) =>
                    p ? { ...p, category: e.target.value as AdminNewsRecord["category"] } : p
                  )
                }
              >
                <option value="Company Update">Company Update</option>
                <option value="Project Milestone">Project Milestone</option>
                <option value="Sustainability">Sustainability</option>
                <option value="Industry Insight">Industry Insight</option>
                <option value="Press Release">Press Release</option>
              </select>
              <input
                type="date"
                className={styles.input}
                value={editing.publishedDate || ""}
                onChange={(e) =>
                  setEditing((p) => (p ? { ...p, publishedDate: e.target.value } : p))
                }
              />
              <input
                className={styles.input}
                placeholder="Author"
                value={editing.authorName || ""}
                onChange={(e) =>
                  setEditing((p) => (p ? { ...p, authorName: e.target.value } : p))
                }
              />
            </div>

            <textarea
              className={styles.textarea}
              placeholder="Short Description *"
              value={editing.summary || ""}
              onChange={(e) => setEditing((p) => (p ? { ...p, summary: e.target.value } : p))}
            />
            <textarea
              className={styles.textarea}
              placeholder="Full Article Content *"
              value={editing.content || ""}
              onChange={(e) => setEditing((p) => (p ? { ...p, content: e.target.value } : p))}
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
                {saving ? "Publishing..." : "Publish Article"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <MediaPickerModal
        open={pickerOpen}
        title="Select Featured Image"
        imagesOnly
        onClose={() => setPickerOpen(false)}
        onSelect={(file) =>
          setEditing((p) =>
            p ? { ...p, coverImage: { id: file.id, url: file.url, name: file.name } } : p
          )
        }
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Article"
        description={`Delete "${deleteTarget?.title || ""}" permanently?`}
        variant="danger"
        confirmLabel="Delete"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleDelete()}
      />
    </div>
  );
}
