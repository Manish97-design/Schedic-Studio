import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PagePlaceholder } from "@/components/layout/PagePlaceholder";
import { getService, services } from "@/content/services";

type Props = { params: Promise<{ service: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).service);
  return { title: service?.title };
}

export default async function Page({ params }: Props) {
  const service = getService((await params).service);
  if (!service) notFound();
  return <PagePlaceholder eyebrow={`Services / ${service.short}`} title={service.title} phase={4} />;
}
