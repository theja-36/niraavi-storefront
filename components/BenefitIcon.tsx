import { Clock, CreditCard, Gift, Heart, Leaf, Recycle, RotateCcw, ShieldCheck, Sparkles, Truck } from "lucide-react";
import type { BenefitIcon as Name } from "@/content/schema";

const ICONS = {
  truck: Truck,
  returns: RotateCcw,
  card: CreditCard,
  leaf: Leaf,
  gift: Gift,
  shield: ShieldCheck,
  clock: Clock,
  heart: Heart,
  sparkle: Sparkles,
  recycle: Recycle,
} as const;

export function BenefitIcon({ name, size = 22 }: { name: Name; size?: number }) {
  const Icon = ICONS[name];
  return <Icon size={size} strokeWidth={1.4} aria-hidden="true" />;
}
