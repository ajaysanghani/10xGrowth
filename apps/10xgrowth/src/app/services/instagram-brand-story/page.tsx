import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/page-metadata";
import InstagramBrandStory from "@/views/InstagramBrandStory";

export const metadata: Metadata = {
  title: "Instagram Brand Story & Content Strategy",
  description:
    "Build deep audience trust with 10xGrowth's narrative-driven Instagram branding. Personal brand strategy, visual content and community management.",
  alternates: { canonical: "https://10xgrowth.com/services/instagram-brand-story" },
  openGraph: {
    images: [defaultShareImage],
    url: "https://10xgrowth.com/services/instagram-brand-story",
    title: "Instagram Brand Story",
    description:
      "Narrative-driven visual branding that builds deep audience trust on Instagram.",
  },
};

export default function Page() {
    return <InstagramBrandStory />;
}
