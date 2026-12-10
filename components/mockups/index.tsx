import type { ServiceSlug } from "@/content/services";
import { BrowserMockup } from "./BrowserMockup";
import { DashboardMockup } from "./DashboardMockup";
import type { MockTheme } from "./Frame";
import { IntegrationMockup } from "./IntegrationMockup";
import { ShopifyMockup } from "./ShopifyMockup";
import { SopMockup } from "./SopMockup";

export { BrowserMockup, DashboardMockup, IntegrationMockup, ShopifyMockup, SopMockup };

const bySlug = {
  websites: BrowserMockup,
  shopify: ShopifyMockup,
  dashboards: DashboardMockup,
  integrations: IntegrationMockup,
  sops: SopMockup,
} satisfies Record<ServiceSlug, unknown>;

/** The mockup that represents a service. */
export function ServiceMockup({
  slug,
  theme = "light",
  className,
}: {
  slug: ServiceSlug;
  theme?: MockTheme;
  className?: string;
}) {
  const Mockup = bySlug[slug];
  return <Mockup theme={theme} className={className} />;
}
