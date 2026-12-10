import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

export const metadata: Metadata = { title: "About" };

export default function Page() {
  return <PagePlaceholder eyebrow="About" title="Built around your business. Designed for what comes next." phase={7} />;
}
