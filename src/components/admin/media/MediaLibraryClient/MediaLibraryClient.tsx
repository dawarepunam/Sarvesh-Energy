"use client";

import { useCallback, useEffect, useState, type ChangeEvent } from "react";
import { Copy, ExternalLink, FileText, Trash2, Upload } from "lucide-react";
import { getStrapiBaseUrl } from "@/lib/strapi";
import {
  deleteAdminMedia,
  listAdminMedia,
  uploadAdminMedia,
  type AdminMediaFile,
} from "@/services/admin/media.service";
import { useToast } from "@/hooks/admin";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { EmptyState } from "@/components/admin/common/EmptyState";
import { ConfirmDialog } from "@/components/admin/common/ConfirmDialog";
import type { MediaLibraryClientProps } from "./MediaLibraryClient.types";
import styles from "./MediaLibraryClient.module.scss";

function resolveMediaUrl(url: string): string {
  if (url.startsWith("http")) return url;
  return `${getStrapiBaseUrl()}${url.startsWith("/") ? url : `/${url}`}`;
}

export function MediaLibraryClient({ readOnly }: MediaLibraryClientProps) {
  const { showToast } = useToast();
  const [files, setFiles] = useState<AdminMediaFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | "image" | "pdf" | "doc">("all");
  const [deleteTarget, setDeleteTarget] = useState<AdminMediaFile | null>(null);

  const loadFiles = useCallback(async () => {
    setLoading(true);
    const res = await listAdminMedia();
    if (res.ok && Array.isArray(res.data)) {
      setFiles(res.data);
    } else {
      showToast({
        variant: "error",
        title: "Failed to load media",
        description: res.error?.message,
      });
    }
    setLoading(false);
  }, [showToast]);

  useEffect(() => {
    void loadFiles();
  }, [loadFiles]);

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files ? Array.from(e.target.files) : [];
    if (selected.length === 0) return;

    setUploading(true);
    const res = await uploadAdminMedia(selected);
    setUploading(false);
    e.target.value = "";

    if (!res.ok) {
      showToast({ variant: "error", title: "Upload failed", description: res.error?.message });
      return;
    }

    showToast({
      variant: "success",
      title: "Upload complete",
      description: `${selected.length} file(s) uploaded to Strapi Media Library.`,
    });
    void loadFiles();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const res = await deleteAdminMedia(deleteTarget.id);
    setDeleteTarget(null);
    if (!res.ok) {
      showToast({ variant: "error", title: "Delete failed", description: res.error?.message });
      return;
    }
    showToast({ variant: "success", title: "Media file deleted" });
    void loadFiles();
  };

  const copyUrl = async (url: string) => {
    await navigator.clipboard.writeText(resolveMediaUrl(url));
    showToast({ variant: "info", title: "URL copied" });
  };

  const filtered = files.filter((f) => {
    if (typeFilter === "image" && !f.mime.startsWith("image/")) return false;
    if (typeFilter === "pdf" && f.mime !== "application/pdf") return false;
    if (typeFilter === "doc" && (f.mime.startsWith("image/") || f.mime === "application/pdf")) {
      return false;
    }
    if (search.trim()) {
      return f.name.toLowerCase().includes(search.trim().toLowerCase());
    }
    return true;
  });

  return (
    <div className={styles.wrap}>
      <PageHeader
        eyebrow="Strapi Upload Assets"
        title="Media Library"
        description="Upload images, PDFs, and documents, preview assets, filter by file type, or clean up unused media."
        actions={
          !readOnly ? (
            <label className={styles.uploadBtn}>
              <Upload className="h-4 w-4" />
              <span>{uploading ? "Uploading..." : "Upload Files"}</span>
              <input
                type="file"
                multiple
                accept="image/*,.pdf,.doc,.docx,.csv,.txt"
                disabled={uploading}
                onChange={handleUpload}
                className="hidden"
              />
            </label>
          ) : null
        }
      />

      <div className={styles.toolbar}>
        <input
          type="search"
          className={styles.input}
          placeholder="Search filename..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className={styles.input}
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as typeof typeFilter)}
        >
          <option value="all">All File Types</option>
          <option value="image">Images</option>
          <option value="pdf">PDF Documents</option>
          <option value="doc">Other Documents</option>
        </select>
      </div>

      {loading ? (
        <LoadingSkeleton variant="cards" rows={6} />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No matching media files"
          description="Upload images or PDF documents using the Upload Files button."
        />
      ) : (
        <div className={styles.grid}>
          {filtered.map((file) => {
            const fullUrl = resolveMediaUrl(file.url);
            const isImg = file.mime.startsWith("image/");
            return (
              <article key={file.id} className={styles.card}>
                <div className={styles.thumb}>
                  {isImg ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={fullUrl} alt={file.alternativeText || file.name} />
                  ) : (
                    <FileText className="h-9 w-9 text-[#e1ba68]" />
                  )}
                </div>
                <div className={styles.body}>
                  <div className={styles.name} title={file.name}>
                    {file.name}
                  </div>
                  <div className={styles.meta}>
                    {file.ext?.toUpperCase() || file.mime} · {Math.round(file.size)} KB
                  </div>
                  <div className={styles.actions}>
                    <button
                      type="button"
                      onClick={() => void copyUrl(file.url)}
                      className={styles.btnSecondary}
                      title="Copy URL"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={fullUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.btnSecondary}
                      title="Open Preview"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    {!readOnly ? (
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(file)}
                        className={styles.btnDanger}
                        title="Delete Media"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Media Asset"
        description={`Delete "${deleteTarget?.name || ""}"? Ensure it is not actively referenced by a published page.`}
        variant="danger"
        confirmLabel="Delete"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleDelete()}
      />
    </div>
  );
}
