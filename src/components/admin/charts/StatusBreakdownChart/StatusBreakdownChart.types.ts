import type { StatusCountPoint } from "@/types/admin";

export interface StatusBreakdownChartProps {
  title: string;
  subtitle?: string;
  data: StatusCountPoint[];
  accent?: "forest" | "gold";
}
