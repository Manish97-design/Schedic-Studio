import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

export const metadata: Metadata = { title: "Work" };

export default function Page() {
  return <PagePlaceholder eyebrow="Work" title="Selected work." phase={6} dark />;
}
