import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

export const metadata: Metadata = { title: "Contact" };

export default function Page() {
  return <PagePlaceholder eyebrow="Contact" title="Let's talk." phase={8} />;
}
