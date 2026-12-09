"use client";

import { useCallback, useMemo, useState } from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import { ToastContext } from "@/hooks/admin/useToast";
import type { ToastMessage, ToastVariant } from "@/types/admin";
import type { ToastProviderProps } from "./ToastProvider.types";
import styles from "./ToastProvider.module.scss";

function ToastIcon({ variant }: { variant: ToastVariant }) {
  switch (variant) {
    case "success":
      return <CheckCircle2 className={`${styles.icon} ${styles.iconSuccess} h-4 w-4`} />;
    case "error":
      return <AlertCircle className={`${styles.icon} ${styles.iconError} h-4 w-4`} />;
    case "warning":
      return <AlertTriangle className={`${styles.icon} ${styles.iconWarning} h-4 w-4`} />;
    default:
      return <Info className={`${styles.icon} ${styles.iconInfo} h-4 w-4`} />;
  }
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (toast: Omit<ToastMessage, "id">) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      const next: ToastMessage = { id, ...toast };
      setToasts((prev) => [...prev.slice(-4), next]);

      const duration = toast.durationMs ?? 4500;
      if (duration > 0) {
        setTimeout(() => {
          dismissToast(id);
        }, duration);
      }
    },
    [dismissToast]
  );

  const value = useMemo(
    () => ({ toasts, showToast, dismissToast }),
    [toasts, showToast, dismissToast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className={styles.viewport}
        role="region"
        aria-live="polite"
        aria-label="Notifications"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="status"
            className={`${styles.toast} ${styles[toast.variant]}`}
          >
            <ToastIcon variant={toast.variant} />
            <div className={styles.body}>
              <p className={styles.title}>{toast.title}</p>
              {toast.description ? (
                <p className={styles.description}>{toast.description}</p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className={styles.closeBtn}
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
