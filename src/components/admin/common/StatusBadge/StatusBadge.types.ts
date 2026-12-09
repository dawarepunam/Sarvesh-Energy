export type BadgeTone = "forest" | "gold" | "emerald" | "charcoal" | "danger" | "warning";

export interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
}
