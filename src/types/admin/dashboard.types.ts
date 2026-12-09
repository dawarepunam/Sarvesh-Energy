export interface DashboardStats {
  totalProjects: number;
  activeProjects: number;
  totalEnquiries: number;
  newEnquiries: number;
  pendingEnquiries: number;
  totalJobApplications: number;
  publishedNews: number;
}

export interface MonthlyEnquiryPoint {
  month: string;
  count: number;
}

export interface StatusCountPoint {
  status: string;
  count: number;
}

export interface DashboardPendingTask {
  id: string;
  title: string;
  module: string;
  href: string;
  count: number;
  priority: "high" | "medium" | "low";
}

export interface DashboardActivityItem {
  id: string;
  actorName: string;
  actorRole: string;
  action: string;
  module: string;
  recordTitle: string;
  summary: string;
  createdAt: string;
}

export interface DashboardSummaryData {
  generatedAt: string;
  stats: DashboardStats;
  charts: {
    monthlyEnquiries: MonthlyEnquiryPoint[];
    projectStatuses: StatusCountPoint[];
    applicationStatuses: StatusCountPoint[];
  };
  pendingTasks: DashboardPendingTask[];
  recentActivities: DashboardActivityItem[];
}
