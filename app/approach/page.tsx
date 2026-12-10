import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

export const metadata: Metadata = { title: "Our Approach" };

export default function Page() {
  return <PagePlaceholder eyebrow="Our approach" title="More than technology. A better way to run your business." phase={5} />;
}
