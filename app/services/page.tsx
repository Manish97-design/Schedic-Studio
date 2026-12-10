import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

export const metadata: Metadata = { title: "Services" };

export default function Page() {
  return <PagePlaceholder eyebrow="Services" title="Everything your business needs to work smarter." phase={4} />;
}
