import { notFound } from "next/navigation";
import PartnerLanding from "@/views/PartnerLanding";
import { partnerPages } from "@/content/partner-pages";
import { pageMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return partnerPages.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const partner = partnerPages.find((p) => p.slug === slug);
  return partner ? pageMetadata(partner.meta) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const partner = partnerPages.find((p) => p.slug === slug);
  if (!partner) notFound();
  return <PartnerLanding partner={partner} />;
}
