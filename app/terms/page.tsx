import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

export const metadata: Metadata = { title: "Terms" };

export default function Page() {
  return <PagePlaceholder eyebrow="Legal" title="Terms" phase={9} />;
}
