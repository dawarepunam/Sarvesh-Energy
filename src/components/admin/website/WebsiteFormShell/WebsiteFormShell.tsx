"use client";

import { Loader2, RefreshCw, Save, UploadCloud } from "lucide-react";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import type { WebsiteFormShellProps } from "./WebsiteFormShell.types";
import styles from "./WebsiteFormShell.module.scss";

export function WebsiteFormShell({
  title,
  subtitle,
  backHref = "/admin/website",
  backLabel = "Website Management",
  loading,
  saving,
  error,
  readOnly,
  onRetry,
  onSaveDraft,
  onPublish,
  children,
}: WebsiteFormShellProps) {
  return (
    <div className={styles.wrapper}>
      <PageHeader
        eyebrow="Website CMS Sync"
        title={title}
        description={subtitle}
        backHref={backHref}
        backLabel={backLabel}
        actions={
          !readOnly && !loading && !error ? (
            <div className={styles.actionRow}>
              {onSaveDraft ? (
                <button
                  type="button"
                  disabled={saving}
                  onClick={onSaveDraft}
                  className={styles.btnSecondary}
                >
                  <Save className="h-4 w-4" />
                  <span>Save Draft</span>
                </button>
              ) : null}
              <button
                type="button"
                disabled={saving}
                onClick={onPublish}
                className={styles.btnGold}
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <UploadCloud className="h-4 w-4" />
                )}
                <span>{saving ? "Publishing..." : "Save & Publish"}</span>
              </button>
            </div>
          ) : null
        }
      />

      {loading ? <LoadingSkeleton variant="block" /> : null}

      {!loading && error ? (
        <div role="alert" className={styles.errorBox}>
          <strong>Unable to load Strapi content</strong>
          <span>{error}</span>
          {onRetry ? (
            <button type="button" onClick={onRetry} className={styles.btnPrimary}>
              <RefreshCw className="h-4 w-4" />
              <span>Retry</span>
            </button>
          ) : null}
        </div>
      ) : null}

      {!loading && !error ? children : null}
    </div>
  );
}

export { styles as websiteFormStyles };
