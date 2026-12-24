import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import type { PageMeta } from "@/content/types";
import { SITE_URL } from "@/content/shared";
import ogLogo from "@/assets/og-logo.png";

// Next.js replaces (does not merge) the layout's openGraph and twitter objects,
// so the shared image and card type are repeated here.
// 1200x630, with the logo inside the centre square that WhatsApp crops to.
export const defaultShareImage = {
  url: ogLogo.src,
  width: ogLogo.width,
  height: ogLogo.height,
  alt: "10xGrowth logo",
};

/** Same title and description in the page, Open Graph and Twitter tags, plus a canonical URL. */
export function pageMetadata(meta: PageMeta, image?: { src: StaticImageData; alt: string }): Metadata {
  const url = `${SITE_URL}${meta.path}`;
  const shareImage = image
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
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [shareImage.url],
    },
  };
}
