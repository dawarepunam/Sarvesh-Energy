"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import {
  listActivityLogs,
  type AdminActivityLogRecord,
} from "@/services/admin/settings.service";
import { useToast } from "@/hooks/admin";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { StatusBadge } from "@/components/admin/common/StatusBadge";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { EmptyState } from "@/components/admin/common/EmptyState";
import type { ActivityLogsClientProps } from "./ActivityLogsClient.types";
import styles from "./ActivityLogsClient.module.scss";

export function ActivityLogsClient({ defaultModule = "" }: ActivityLogsClientProps) {
  const { showToast } = useToast();
  const [logs, setLogs] = useState<AdminActivityLogRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [moduleFilter, setModuleFilter] = useState(defaultModule);

  const loadLogs = useCallback(async () => {
    setLoading(true);
    const res = await listActivityLogs(moduleFilter);
    if (res.ok && Array.isArray(res.data?.data)) {
      setLogs(res.data.data);
    } else {
      showToast({
        variant: "error",
        title: "Failed to load activity logs",
        description: res.error?.message,
      });
    }
    setLoading(false);
  }, [moduleFilter, showToast]);

  useEffect(() => {
    void loadLogs();
  }, [loadLogs]);

  return (
    <div className={styles.wrap}>
      <PageHeader
        eyebrow="Audit & Governance"
        title="Admin Activity Logs"
        description="Complete Strapi-backed audit trail tracking administrative changes across Website, Projects, Enquiries, Quotations, Careers, News, and Users."
        actions={
          <button
            type="button"
            onClick={() => void loadLogs()}
            className="inline-flex items-center gap-1.5 rounded border border-[#e2ded3] bg-white px-3 py-2 text-xs font-semibold text-[#0f1412]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Refresh Logs</span>
          </button>
        }
      />

      <div className={styles.filterBar}>
        <label className="text-xs font-semibold text-[#5c6b64]">Filter Module:</label>
        <select
          className={styles.input}
          value={moduleFilter}
          onChange={(e) => setModuleFilter(e.target.value)}
        >
          <option value="">All Modules</option>
          <option value="Website">Website</option>
          <option value="Projects">Projects</option>
          <option value="Technology">Technology</option>
          <option value="Enquiries">Enquiries</option>
          <option value="Quotations">Quotations</option>
          <option value="Careers">Careers</option>
          <option value="News">News</option>
          <option value="Users">Users</option>
        </select>
      </div>

      {loading ? (
        <LoadingSkeleton variant="table" rows={5} />
      ) : logs.length === 0 ? (
        <EmptyState
          title="No activity logs yet"
          description="Admin mutations across any module will automatically record audit entries here."
        />
      ) : (
        <div className={styles.tableCard}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Date &amp; Time</th>
                <th>User &amp; Role</th>
                <th>Module</th>
                <th>Action</th>
                <th>Record</th>
                <th>Change Summary</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.documentId}>
                  <td className="font-mono text-xs text-[#5c6b64]">
                    {new Date(log.createdAt).toLocaleString("en-IN")}
                  </td>
                  <td>
                    <strong>{log.actorName || log.actorEmail}</strong>
                    <div className="text-xs text-[#5c6b64]">
                      {log.actorRole || log.actorEmail}
                    </div>
                  </td>
                  <td>
                    <StatusBadge label={log.module} tone="forest" />
                  </td>
                  <td>
                    <strong>{log.action}</strong>
                  </td>
                  <td className="font-mono text-xs">{log.recordTitle || log.recordDocumentId || "—"}</td>
                  <td>{log.summary || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
