import { notFound } from "next/navigation";
import StudioDetail from "@/views/StudioDetail";
import { studios } from "@/content/shared";
import { studioPages } from "@/content/studio-pages";
import { pageMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return studios.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const studio = studios.find((s) => s.slug === slug);
  return studio ? pageMetadata(studioPages[studio.slug].meta) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const studio = studios.find((s) => s.slug === slug);
  if (!studio) notFound();
  return <StudioDetail studio={studio} />;
}
