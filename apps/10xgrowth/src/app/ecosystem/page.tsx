import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/page-metadata";
import Link from "next/link";
import { IntroductionPage, introductionMetadata } from "@sasarjan/web-core";
import { Shell } from "@/components/site/Shell";
import { site } from "../../../site.config";

export const metadata: Metadata = {
  ...introductionMetadata,
  alternates: { canonical: "https://10xgrowth.com/ecosystem" },
  openGraph: {
    images: [defaultShareImage],
    url: "https://10xgrowth.com/ecosystem",
    title: introductionMetadata.title,
    description: introductionMetadata.description,
    type: "website",
  },
};

export default function Page() {
  return (
    <Shell condensedFooter>
      <div className="pt-20">
        <IntroductionPage site={site} linkComponent={Link} />
      </div>
    </Shell>
  );
}
