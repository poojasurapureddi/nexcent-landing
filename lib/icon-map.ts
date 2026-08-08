import {
  CircleDot,
  Shell,
  CreditCard,
  Type,
  Loader,
  Infinity as InfinityIcon,
  Users,
  Building2,
  Handshake,
  ShieldCheck,
  MousePointerClick,
  Instagram,
  Dribbble,
  Twitter,
  Youtube,
  type LucideIcon,
} from "lucide-react";

// Maps string identifiers from JSON content to Lucide icon components.
// Keeping this indirection lets non-developers edit data/*.json
// without touching component code or import statements.
export const iconMap: Record<string, LucideIcon> = {
  "circle-dot": CircleDot,
  shell: Shell,
  "credit-card": CreditCard,
  type: Type,
  loader: Loader,
  infinity: InfinityIcon,
  users: Users,
  "building-2": Building2,
  handshake: Handshake,
  "shield-check": ShieldCheck,
  "mouse-pointer-click": MousePointerClick,
  instagram: Instagram,
  dribbble: Dribbble,
  twitter: Twitter,
  youtube: Youtube,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? CircleDot;
}
