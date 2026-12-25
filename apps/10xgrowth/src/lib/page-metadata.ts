import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import type { PageMeta } from "@/content/types";
import { SITE_URL } from "@/content/shared";
import shareImage from "@/assets/share-image.png";

// Next.js replaces (does not merge) the layout's openGraph and twitter objects,
// so the shared image and card type are repeated here.
// 1200x630, with the logo and headline inside the centre square that WhatsApp crops to.
export const defaultShareImage = {
  url: shareImage.src,
  width: shareImage.width,
  height: shareImage.height,
  alt: "10xGrowth. Grow with the team you have. We bring the rest.",
};

/** Same title and description in the page, Open Graph and Twitter tags, plus a canonical URL. */
export function pageMetadata(meta: PageMeta, image?: { src: StaticImageData; alt: string }): Metadata {
  const url = `${SITE_URL}${meta.path}`;
  const picture = image
    ? { url: image.src.src, width: image.src.width, height: image.src.height, alt: image.alt }
    : defaultShareImage;
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: { canonical: url },
    openGraph: {
      siteName: "10xGrowth",
      type: "website",
      locale: "en_IN",
      url,
      title: meta.title,
      description: meta.description,
      images: [picture],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [picture.url],
    },
  };
}
