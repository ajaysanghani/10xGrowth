import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/page-metadata";
import PerformanceMarketing from "@/views/PerformanceMarketing";

export const metadata: Metadata = {
  title: "Performance Marketing & Lead Generation",
  description:
    "Drive measurable business growth with 10xGrowth's data-driven performance marketing. SEO, paid media, conversion optimization and qualified leads.",
  alternates: { canonical: "https://10xgrowth.com/services/performance-marketing" },
  openGraph: {
    images: [defaultShareImage],
    url: "https://10xgrowth.com/services/performance-marketing",
    title: "Performance Marketing",
    description:
      "Data-driven performance marketing — SEO, paid media, and conversion optimization for measurable ROI.",
  },
};

export default function Page() {
  return <PerformanceMarketing />;
}
