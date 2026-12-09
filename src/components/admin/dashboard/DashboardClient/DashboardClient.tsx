"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  Briefcase,
  Clock,
  FolderKanban,
  Inbox,
  MailWarning,
  Newspaper,
  RefreshCw,
} from "lucide-react";
import { ADMIN_ROLE_LABELS } from "@/lib/admin/rbac";
import { getAdminDashboardSummary } from "@/services/admin/dashboard.service";
import { useToast } from "@/hooks/admin";
import type { DashboardSummaryData } from "@/types/admin";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { StatusBadge } from "@/components/admin/common/StatusBadge";
import { MonthlyBarChart } from "@/components/admin/charts/MonthlyBarChart";
import { StatusBreakdownChart } from "@/components/admin/charts/StatusBreakdownChart";
import { StatCard } from "../StatCard";
import { PendingTasksPanel } from "../PendingTasksPanel";
import { RecentActivityList } from "../RecentActivityList";
import type { DashboardClientProps } from "./DashboardClient.types";
import styles from "./DashboardClient.module.scss";

export function DashboardClient({ user, forbiddenAlert }: DashboardClientProps) {
  const router = useRouter();
  const { showToast } = useToast();

  const [data, setData] = useState<DashboardSummaryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadSummary = useCallback(
    async (isManualRefresh = false) => {
      if (isManualRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const res = await getAdminDashboardSummary();
      if (!res.ok || !res.data) {
        if (res.status === 401) {
          router.replace("/admin/login?expired=1");
          return;
        }
        const msg = res.error?.message || "Unable to load live dashboard data.";
        setError(msg);
        if (isManualRefresh) {
          showToast({ variant: "error", title: "Refresh failed", description: msg });
        }
      } else {
        setData(res.data);
        if (isManualRefresh) {
          showToast({
            variant: "success",
            title: "Dashboard updated",
            description: "Metrics refreshed from Strapi database.",
          });
        }
      }

      setLoading(false);
      setRefreshing(false);
    },
    [router, showToast]
  );

  useEffect(() => {
    void loadSummary(false);
  }, [loadSummary]);

  const roleLabel = ADMIN_ROLE_LABELS[user.role.type] || user.role.name;

  if (loading) {
    return (
      <div className={styles.container}>
        <LoadingSkeleton variant="cards" rows={4} />
        <LoadingSkeleton variant="block" />
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className={styles.container}>
        <div role="alert" className={styles.errorPanel}>
          <h2 className={styles.errorTitle}>Failed to Load Dashboard Metrics</h2>
          <p className={styles.errorDesc}>{error}</p>
          <button
            type="button"
            onClick={() => void loadSummary(false)}
            className={styles.retryBtn}
          >
            <RefreshCw className="h-4 w-4" />
            <span>Retry</span>
          </button>
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className={styles.container}>
      {forbiddenAlert ? (
        <div role="alert" className={styles.alertForbidden}>
          Access denied: your current role ({roleLabel}) does not permit access to that
          section.
        </div>
      ) : null}

      <section className={styles.toolbar}>
        <div>
          <p className={styles.toolbarEyebrow}>Sarvesh Energy Private Ltd. · Executive Overview</p>
          <h2 className={styles.toolbarTitle}>Live Operations &amp; Portfolio Dashboard</h2>
        </div>

        <div className={styles.toolbarActions}>
          <StatusBadge label={roleLabel} tone="forest" />
          <button
            type="button"
            onClick={() => void loadSummary(true)}
            disabled={refreshing}
            className={styles.refreshBtn}
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
            <span>{refreshing ? "Refreshing..." : "Refresh Data"}</span>
          </button>
        </div>
      </section>

      <section className={styles.kpiGrid} aria-label="Key Performance Metrics">
        <StatCard
          label="Total Projects"
          value={data.stats.totalProjects}
          hint="All pipeline & concept assets"
          href="/admin/projects"
          icon={<FolderKanban className="h-4 w-4" />}
          tone="forest"
        />
        <StatCard
          label="Active Projects"
          value={data.stats.activeProjects}
          hint="Under Development, In Progress, Operational"
          href="/admin/projects"
          icon={<Activity className="h-4 w-4" />}
          tone="emerald"
        />
        <StatCard
          label="Total Enquiries"
          value={data.stats.totalEnquiries}
          hint="All corporate & project enquiries"
          href="/admin/enquiries"
          icon={<Inbox className="h-4 w-4" />}
          tone="forest"
        />
        <StatCard
          label="New Enquiries"
          value={data.stats.newEnquiries}
          hint="Unreviewed incoming submissions"
          href="/admin/enquiries?status=New"
          icon={<MailWarning className="h-4 w-4" />}
          tone="gold"
        />
        <StatCard
          label="Pending Enquiries"
          value={data.stats.pendingEnquiries}
          hint="Open / active follow-up queue"
          href="/admin/enquiries"
          icon={<Clock className="h-4 w-4" />}
          tone="gold"
        />
        <StatCard
          label="Job Applications"
          value={data.stats.totalJobApplications}
          hint="Candidate applications received"
          href="/admin/careers/applications"
          icon={<Briefcase className="h-4 w-4" />}
          tone="charcoal"
        />
        <StatCard
          label="Published News"
          value={data.stats.publishedNews}
          hint="Live corporate announcements"
          href="/admin/news"
          icon={<Newspaper className="h-4 w-4" />}
          tone="emerald"
        />
      </section>

      <section className={styles.chartsGrid} aria-label="Analytics Charts">
        <MonthlyBarChart
          title="Monthly Enquiries"
          subtitle="Last 6 months (live database counts)"
          data={data.charts.monthlyEnquiries}
        />
        <StatusBreakdownChart
          title="Project Status Distribution"
          subtitle="Proposed vs Active vs Operational"
          data={data.charts.projectStatuses}
          accent="forest"
        />
        <StatusBreakdownChart
          title="Career Applications"
          subtitle="Pipeline by review stage"
          data={data.charts.applicationStatuses}
          accent="gold"
        />
      </section>

      <section className={styles.bottomGrid} aria-label="Operational Queues">
        <PendingTasksPanel tasks={data.pendingTasks} />
        <RecentActivityList items={data.recentActivities} />
      </section>
    </div>
  );
}
