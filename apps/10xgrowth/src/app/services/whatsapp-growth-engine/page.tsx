import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/page-metadata";
import WhatsappGrowthEngine from "@/views/WhatsappGrowthEngine";

export const metadata: Metadata = {
  title: "WhatsApp Growth Engine — Automated Customer Journeys",
  description:
    "Turn WhatsApp into a high-conversion business growth channel with 10xGrowth's automated, personalized customer journeys. Drive engagement and revenue.",
  alternates: { canonical: "https://10xgrowth.com/services/whatsapp-growth-engine" },
  openGraph: {
    images: [defaultShareImage],
    url: "https://10xgrowth.com/services/whatsapp-growth-engine",
    title: "WhatsApp Growth Engine",
    description:
      "Turn WhatsApp into a high-conversion growth channel with automated, personalized customer journeys.",
  },
};

export default function Page() {
  return <WhatsappGrowthEngine />;
}
