import type { ReactNode } from "react";

export interface StatCardProps {
  label: string;
  value: number;
  hint?: string;
  href: string;
  icon: ReactNode;
  tone?: "forest" | "gold" | "emerald" | "charcoal";
}
