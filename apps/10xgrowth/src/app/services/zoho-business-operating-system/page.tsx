import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/page-metadata";
import ZohoBusinessOperatingSystem from "@/views/ZohoBusinessOperatingSystem";

export const metadata: Metadata = {
  title: "Zoho Business Operating System: CRM & Operations",
  description:
    "Unify your business on Zoho with 10xGrowth's certified implementation experts. CRM, operations, and analytics in one platform.",
  alternates: { canonical: "https://10xgrowth.com/services/zoho-business-operating-system" },
  openGraph: {
    images: [defaultShareImage],
    url: "https://10xgrowth.com/services/zoho-business-operating-system",
    title: "Zoho Business Operating System",
    description:
      "Unify your business on Zoho — CRM, operations, and analytics in one integrated growth platform.",
  },
};

export default function Page() {
  return <ZohoBusinessOperatingSystem />;
}
