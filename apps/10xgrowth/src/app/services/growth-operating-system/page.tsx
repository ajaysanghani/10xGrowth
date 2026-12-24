import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/page-metadata";
import GrowthOperatingSystem from "@/views/GrowthOperatingSystem";

export const metadata: Metadata = {
  title: "Growth Operating System for Scalable Business",
  description:
    "Architect predictable, scalable business growth with 10xGrowth's Growth Operating System. Strategy, execution, and measurement in one framework.",
  alternates: { canonical: "https://10xgrowth.com/services/growth-operating-system" },
  openGraph: {
    images: [defaultShareImage],
    url: "https://10xgrowth.com/services/growth-operating-system",
    title: "Growth Operating System",
    description:
      "A structured system for predictable, scalable growth — strategy, execution, and measurement in one framework.",
  },
};

export default function Page() {
  return <GrowthOperatingSystem />;
}
