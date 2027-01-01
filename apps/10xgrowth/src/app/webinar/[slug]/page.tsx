import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import WebinarDetail from "@/views/WebinarDetail";
import { findWebinar, webinars } from "@/content/webinars";
import { pageMetadata } from "@/lib/page-metadata";

// Registration for a session closes within the hour after it ends.
export const revalidate = 3600;

interface Props {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => webinars.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const webinar = findWebinar((await params).slug);
  return webinar ? pageMetadata(webinar.meta, { src: webinar.presenter.photo, alt: webinar.presenter.name }) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const webinar = findWebinar(slug);
  if (!webinar) notFound();
  // Addresses typed with other capitals still arrive at the right page.
  if (webinar.slug !== slug) permanentRedirect(webinar.meta.path);
  return <WebinarDetail webinar={webinar} />;
}
