import type { Metadata } from "next";
import ArnabSom from "@/views/ArnabSom";
import arnabImage from "@/assets/arnab.jpeg";

export const metadata: Metadata = {
  title: "Arnab Som | AI Forward Deployed Engineer",
  description:
    "Meet Arnab Som, AI Forward Deployed Engineer at 10xGrowth. AI assistants, voice and WhatsApp automation, B2B portals and cloud, from first scope to live product.",
  alternates: { canonical: "https://10xgrowth.com/Arnab-Som" },
  openGraph: {
    url: "https://10xgrowth.com/Arnab-Som",
    type: "profile",
    title: "Arnab Som | AI Forward Deployed Engineer",
    description:
      "AI assistants, voice and WhatsApp automation, B2B portals and cloud, built around how your team works and supported after launch.",
    images: [
      {
        url: arnabImage.src,
        width: arnabImage.width,
        height: arnabImage.height,
        alt: "Arnab Som",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arnab Som | AI Forward Deployed Engineer",
    description:
      "AI assistants, voice and WhatsApp automation, B2B portals and cloud, built around how your team works.",
    images: [arnabImage.src],
  },
};

export default function Page() {
  return <ArnabSom />;
}
