/**
 * The five services. Phase 1 holds only what navigation needs; the detail
 * content (included items, steps, related) is added in phase 4.
 */

export type ServiceSlug = "websites" | "shopify" | "dashboards" | "integrations" | "sops";

export type ServiceIcon = "globe" | "shopping-bag" | "chart" | "workflow" | "clipboard";

export type Service = {
  slug: ServiceSlug;
  /** Full name, used on pages and in the footer. */
  title: string;
  /** Short name, used in chips, the orbit and the flow line. */
  short: string;
  /** One line, used in nav dropdown and teaser cards. */
  line: string;
  icon: ServiceIcon;
};

export const services: Service[] = [
  {
    slug: "websites",
    title: "Website Design & Development",
    short: "Website",
    line: "Beautiful, high-performing websites that turn visitors into enquiries and sales.",
    icon: "globe",
  },
  {
    slug: "shopify",
    title: "Shopify Development & Management",
    short: "Shopify",
    line: "Launch, improve and manage stores that deliver exceptional shopping experiences.",
    icon: "shopping-bag",
  },
  {
    slug: "dashboards",
    title: "Custom Business Dashboards",
    short: "Dashboards",
    line: "Clear, actionable insight from your business data.",
    icon: "chart",
  },
  {
    slug: "integrations",
    title: "Software Integration & Automation",
    short: "Integrations",
    line: "Less manual work. No disconnected systems.",
    icon: "workflow",
  },
  {
    slug: "sops",
    title: "SOPs & Business Process Optimisation",
    short: "SOPs",
    line: "Consistent, scalable operations your team can follow.",
    icon: "clipboard",
  },
];

export const serviceHref = (slug: ServiceSlug) => `/services/${slug}`;

export const getService = (slug: string) => services.find((s) => s.slug === slug);
