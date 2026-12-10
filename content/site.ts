import { serviceHref, services } from "./services";

/**
 * Site-wide content: navigation, footer, contact and social details.
 * Values in [SQUARE BRACKETS] are placeholders to confirm with the client.
 */

export const site = {
  name: "Schedic Studio",
  tagline: "Technology that moves your business forward.",
  description:
    "Schedic Studio is a London digital systems studio. We build websites and Shopify stores, connect business software, create custom dashboards and design the processes that help businesses scale.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://schedicstudio.com",
  location: "London",
  email: "[hello@schedicstudio.com]",
  /** Real address once confirmed; the mailto stays disabled until then. */
  emailHref: null as string | null,
  responseTime: "We reply within [one working day].",
};

export type NavItem = {
  label: string;
  href: string;
  /** Services opens the dropdown instead of navigating directly. */
  dropdown?: boolean;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", dropdown: true },
  { label: "Our Approach", href: "/approach" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const ctaNav = { label: "Let's Talk", href: "/contact" };

/** Pages whose first section is charcoal: the header uses its dark variant. */
export const darkHeaderRoutes = ["/work"];

export const isActivePath = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export const footerColumns = [
  {
    title: "Services",
    links: services.map((s) => ({ label: s.title, href: serviceHref(s.slug) })),
  },
  {
    title: "Company",
    links: [
      { label: "Our Approach", href: "/approach" },
      { label: "Work", href: "/work" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const social = [
  { label: "LinkedIn", href: null as string | null },
  { label: "Instagram", href: null as string | null },
];

export const legalNav = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];
