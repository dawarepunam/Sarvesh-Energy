import {
  Activity,
  Award,
  BatteryCharging,
  Compass,
  Cpu,
  Globe,
  Layers,
  Leaf,
  ShieldCheck,
  Sparkles,
  Sun,
  TrendingUp,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  sun: Sun,
  wind: Wind,
  leaf: Leaf,
  shield: ShieldCheck,
  cpu: Cpu,
  zap: Zap,
  battery: BatteryCharging,
  trending: TrendingUp,
  compass: Compass,
  layers: Layers,
  globe: Globe,
  activity: Activity,
  award: Award,
  sparkles: Sparkles,
};

export function DynamicIcon({
  name,
  className = "h-5 w-5",
}: {
  name?: string | null;
  className?: string;
}) {
  const key = (name || "").trim().toLowerCase();
  const Icon = ICON_MAP[key] || Zap;
  return <Icon className={className} aria-hidden="true" />;
}
