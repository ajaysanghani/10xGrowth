import type { Metadata } from "next";
import type { PageMeta } from "@/content/types";
import { SITE_URL } from "@/content/shared";
import davidImage from "@/assets/david.jpeg";

// Next.js replaces (does not merge) the layout's openGraph and twitter objects,
// so the shared image and card type are repeated here.
const ogImage = {
  url: davidImage.src,
  width: davidImage.width,
  height: davidImage.height,
  alt: "Prof. David Wittenberg at 10xGrowth",
};

/** Same title and description in the page, Open Graph and Twitter tags, plus a canonical URL. */
export function pageMetadata(meta: PageMeta): Metadata {
  const url = `${SITE_URL}${meta.path}`;
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: { canonical: url },
    openGraph: {
      siteName: "10xGrowth",
      type: "website",
      locale: "en_US",
      url,
      title: meta.title,
      description: meta.description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [ogImage.url],
    },
  };
}
