"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import { FileText, Upload, X } from "lucide-react";
import { getStrapiBaseUrl } from "@/lib/strapi";
import {
  listAdminMedia,
  uploadAdminMedia,
  type AdminMediaFile,
} from "@/services/admin/media.service";
import { useToast } from "@/hooks/admin";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import type { MediaPickerModalProps } from "./MediaPickerModal.types";
import styles from "./MediaPickerModal.module.scss";

function resolveThumbUrl(url: string): string {
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${getStrapiBaseUrl()}${url.startsWith("/") ? url : `/${url}`}`;
}

export function MediaPickerModal({
  open,
  title = "Select or Upload Media",
  imagesOnly = true,
  onSelect,
  onClose,
}: MediaPickerModalProps) {
  const { showToast } = useToast();
  const [files, setFiles] = useState<AdminMediaFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    void listAdminMedia().then((res) => {
      if (res.ok && Array.isArray(res.data)) {
        setFiles(res.data);
      } else {
        showToast({
          variant: "error",
          title: "Media unavailable",
          description: res.error?.message || "Could not load Strapi media files.",
        });
      }
      setLoading(false);
    });
  }, [open, showToast]);

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files ? Array.from(e.target.files) : [];
    if (selected.length === 0) return;
    setUploading(true);
    const res = await uploadAdminMedia(selected);
    setUploading(false);

    if (res.ok && Array.isArray(res.data) && res.data.length > 0) {
      setFiles((prev) => [...res.data!, ...prev]);
      showToast({
        variant: "success",
        title: "Upload complete",
        description: `${res.data.length} file(s) uploaded to Strapi Media Library.`,
      });
    } else {
      showToast({
        variant: "error",
        title: "Upload failed",
        description: res.error?.message || "Could not upload media file.",
      });
    }
    e.target.value = "";
  };

  if (!open) return null;

  const filtered = files.filter((file) => {
    if (imagesOnly && !file.mime.startsWith("image/")) return false;
    if (search.trim()) {
      return file.name.toLowerCase().includes(search.trim().toLowerCase());
    }
    return true;
  });

  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true" aria-label={title}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className={styles.closeBtn}
            aria-label="Close media picker"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className={styles.toolbar}>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search filename..."
            className={styles.searchInput}
          />
          <label className={styles.uploadLabel}>
            <Upload className="h-4 w-4" />
            <span>{uploading ? "Uploading..." : "Upload File"}</span>
            <input
              type="file"
              accept={imagesOnly ? "image/*" : "*/*"}
              multiple
              disabled={uploading}
              onChange={handleUpload}
              className="hidden"
            />
          </label>
        </div>

        {loading ? (
          <div className="p-5">
            <LoadingSkeleton variant="cards" rows={4} />
          </div>
        ) : (
          <div className={styles.grid}>
            {filtered.map((file) => (
              <button
                key={file.id}
                type="button"
                onClick={() => {
                  onSelect(file);
                  onClose();
                }}
                className={styles.tile}
              >
                <div className={styles.thumb}>
                  {file.mime.startsWith("image/") ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={resolveThumbUrl(file.url)} alt={file.alternativeText || file.name} />
                  ) : (
                    <FileText className="h-7 w-7 text-[#e1ba68]" />
                  )}
                </div>
                <div className={styles.fileName}>{file.name}</div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
