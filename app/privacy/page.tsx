import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

export const metadata: Metadata = { title: "Privacy" };

export default function Page() {
  return <PagePlaceholder eyebrow="Legal" title="Privacy policy" phase={9} />;
}
