import type { MonthlyEnquiryPoint } from "@/types/admin";

export interface MonthlyBarChartProps {
  title: string;
  subtitle?: string;
  data: MonthlyEnquiryPoint[];
}
