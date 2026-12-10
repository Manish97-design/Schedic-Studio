import { ChartColumn, ClipboardList, Globe, ShoppingBag, Workflow, type LucideProps } from "lucide-react";
import type { ServiceIcon as IconName } from "@/content/services";

const icons = {
  globe: Globe,
  "shopping-bag": ShoppingBag,
  chart: ChartColumn,
  workflow: Workflow,
  clipboard: ClipboardList,
} satisfies Record<IconName, unknown>;

/** Service icon, lucide at the brand stroke width of 1.6. */
export function ServiceIcon({ name, size = 24, ...props }: { name: IconName } & LucideProps) {
  const Icon = icons[name];
  return <Icon size={size} strokeWidth={1.6} aria-hidden="true" {...props} />;
}
