"use client";

import { useEffect } from "react";
import { AlertTriangle, X } from "lucide-react";
import type { ConfirmDialogProps } from "./ConfirmDialog.types";
import styles from "./ConfirmDialog.module.scss";

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "default",
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !loading) onCancel();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, loading, onCancel]);

  if (!open) return null;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div className={styles.dialog}>
        <div className={styles.header}>
          <div className={styles.titleRow}>
            <span
              className={`${styles.iconWrap} ${
                variant === "danger" ? styles.iconDanger : ""
              }`}
            >
              <AlertTriangle className="h-4 w-4" />
            </span>
            <h2 id="confirm-dialog-title" className={styles.title}>
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className={styles.closeBtn}
            aria-label="Close confirmation dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className={styles.description}>{description}</p>

        <div className={styles.footer}>
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className={styles.cancelBtn}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={variant === "danger" ? styles.confirmDanger : styles.confirmBtn}
          >
            {loading ? "Processing..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
