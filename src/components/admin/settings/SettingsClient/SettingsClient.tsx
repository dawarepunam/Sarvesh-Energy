"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Save } from "lucide-react";
import {
  getAdminSettingsStatus,
  type AdminSettingsStatus,
} from "@/services/admin/settings.service";
import {
  getWebsiteSingleType,
  updateWebsiteSingleType,
} from "@/services/admin/website.service";
import { useToast } from "@/hooks/admin";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { StatusBadge } from "@/components/admin/common/StatusBadge";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import type { SettingsClientProps } from "./SettingsClient.types";
import styles from "./SettingsClient.module.scss";

type AnyObj = Record<string, unknown>;

export function SettingsClient({ user }: SettingsClientProps) {
  const { showToast } = useToast();
  const [status, setStatus] = useState<AdminSettingsStatus | null>(null);
  const [globalDoc, setGlobalDoc] = useState<AnyObj | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadAll = useCallback(async () => {
    setLoading(true);
    const [sRes, gRes] = await Promise.all([
      getAdminSettingsStatus(),
      getWebsiteSingleType<AnyObj>("global-setting"),
    ]);
    if (sRes.ok && sRes.data) setStatus(sRes.data);
    if (gRes.ok && gRes.data?.data) setGlobalDoc(gRes.data.data);
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const seo = (globalDoc?.defaultSeo as AnyObj) || {};

  const handleSaveCompanySeo = async () => {
    if (!globalDoc) return;
    setSaving(true);
    const res = await updateWebsiteSingleType(
      "global-setting",
      {
        siteName: globalDoc.siteName,
        tagline: globalDoc.tagline,
        defaultSeo: seo,
      },
      true
    );
    setSaving(false);

    if (!res.ok) {
      showToast({ variant: "error", title: "Save failed", description: res.error?.message });
      return;
    }

    showToast({
      variant: "success",
      title: "Corporate & SEO settings saved",
      description: "Public metadata cache revalidated.",
    });
  };

  if (loading) return <LoadingSkeleton variant="cards" rows={4} />;

  return (
    <div className={styles.wrap}>
      <PageHeader
        eyebrow="Platform Configuration"
        title="Settings & Security"
        description="Manage corporate brand identity, global SEO metadata, admin profile, email service status, and security posture."
        actions={
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSaveCompanySeo()}
            className={styles.btnGold}
          >
            <Save className="h-4 w-4" />
            <span>{saving ? "Saving..." : "Save Company & SEO"}</span>
          </button>
        }
      />

      <div className={styles.grid}>
        <section className={styles.card}>
          <h3 className={styles.title}>Company Settings &amp; Default SEO</h3>
          <div className={styles.field}>
            <label className={styles.label}>Company Site Name</label>
            <input
              className={styles.input}
              value={String(globalDoc?.siteName || "")}
              onChange={(e) =>
                setGlobalDoc((p) => (p ? { ...p, siteName: e.target.value } : p))
              }
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Corporate Tagline</label>
            <input
              className={styles.input}
              value={String(globalDoc?.tagline || "")}
              onChange={(e) =>
                setGlobalDoc((p) => (p ? { ...p, tagline: e.target.value } : p))
              }
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Default Meta Title (max 70 chars)</label>
            <input
              maxLength={70}
              className={styles.input}
              value={String(seo.metaTitle || "")}
              onChange={(e) =>
                setGlobalDoc((p) =>
                  p ? { ...p, defaultSeo: { ...seo, metaTitle: e.target.value } } : p
                )
              }
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Default Meta Description (max 165 chars)</label>
            <textarea
              maxLength={165}
              className={styles.textarea}
              value={String(seo.metaDescription || "")}
              onChange={(e) =>
                setGlobalDoc((p) =>
                  p ? { ...p, defaultSeo: { ...seo, metaDescription: e.target.value } } : p
                )
              }
            />
          </div>
        </section>

        <section className={styles.card}>
          <h3 className={styles.title}>Admin Profile, Roles &amp; Security</h3>
          <div className={styles.row}>
            <span>Signed-In User</span>
            <strong>{user.username} ({user.email})</strong>
          </div>
          <div className={styles.row}>
            <span>Assigned Role</span>
            <StatusBadge label={user.role.name} tone="forest" />
          </div>
          <div className={styles.row}>
            <span>Database Engine</span>
            <StatusBadge label={status?.databaseClient || "sqlite"} tone="charcoal" />
          </div>
          <div className={styles.row}>
            <span>Session Security</span>
            <span className="text-xs font-medium text-[#277957]">
              {status?.sessionTransport || "HttpOnly Cookie"}
            </span>
          </div>
          <div className={styles.row}>
            <span>Public Admin Registration</span>
            <StatusBadge label={status?.publicSelfRegistration || "Disabled"} tone="emerald" />
          </div>
          <div className={styles.row}>
            <span>Email / SMTP Service</span>
            <StatusBadge
              label={status?.smtpConfigured ? "Configured" : "Not Configured"}
              tone={status?.smtpConfigured ? "emerald" : "warning"}
            />
          </div>
          <p className="m-0 text-xs text-[#5c6b64]">
            {status?.emailProviderStatus}
          </p>
          <div className="pt-2">
            <Link
              href="/admin/users"
              className="text-xs font-semibold text-[#216649] hover:underline"
            >
              Manage Users, Passwords &amp; Role Permissions →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
