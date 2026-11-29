import type { Metadata } from "next";
import Link from "next/link";
import { IntroductionPage, introductionMetadata } from "@sasarjan/web-core";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { site } from "../../../site.config";

export const metadata: Metadata = {
  ...introductionMetadata,
  alternates: { canonical: "https://10xgrowth.com/ecosystem" },
  openGraph: {
    url: "https://10xgrowth.com/ecosystem",
    title: introductionMetadata.title,
    description: introductionMetadata.description,
    type: "website",
  },
};

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />
      <main className="flex-1 pt-20">
        <IntroductionPage site={site} linkComponent={Link} />
      </main>
      <Footer />
    </div>
  );
}
