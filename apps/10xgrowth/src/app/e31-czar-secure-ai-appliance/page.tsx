import type { Metadata } from "next";
import E31Czar from "@/views/E31Czar";
import { E31_APPLIANCE_IMAGE, E31_LOGO, E31_URL, e31Faqs, e31Hero } from "@/content/e31";
import { SITE_URL } from "@/content/shared";

const title = "Czar Secure AI Appliance by Element 31 | 10xGrowth";
const description =
  "Run AI on your own premises and cut AI spend by up to 82.4%. Czar by Element 31 is a sealed, air-gap capable AI appliance for BFSI and large enterprises.";
const shareDescription =
  "Czar by Element 31: private, air-gap capable AI on hardware you own. A listed financial services firm cut its AI bill by 82.4%.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "Element 31",
    "E31",
    "Czar AI appliance",
    "secure AI appliance",
    "sovereign AI",
    "private AI for banks",
    "on-premise LLM",
    "air-gapped AI",
    "AI for BFSI India",
    "reduce AI costs",
  ],
  alternates: { canonical: E31_URL },
  openGraph: {
    url: E31_URL,
    type: "website",
    title: e31Hero.h1.join(" "),
    description: shareDescription,
    images: [{ url: E31_APPLIANCE_IMAGE, width: 1024, height: 1024, alt: "Czar secure AI appliance by Element 31" }],
  },
  twitter: {
    card: "summary_large_image",
    title: e31Hero.h1.join(" "),
    description: shareDescription,
    images: [E31_APPLIANCE_IMAGE],
  },
};

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: E31_URL,
    about: {
      "@type": "Product",
      name: "Czar Secure AI Appliance",
      image: `${SITE_URL}${E31_APPLIANCE_IMAGE}`,
      description:
        "A sealed, tamper-evident AI appliance that runs your models and data on hardware you own, fully air-gapped or connected only to systems you already secure.",
      brand: { "@type": "Brand", name: "Element 31", logo: `${SITE_URL}${E31_LOGO}`, url: "https://e31.io" },
    },
    provider: {
      "@type": "Organization",
      name: "10xGrowth",
      url: SITE_URL,
      contactPoint: {
        "@type": "ContactPoint",
        name: "Karan Grover",
        telephone: "+91-79884-83308",
        contactType: "sales",
        areaServed: "IN",
      },
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: e31Faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function Page() {
  return <E31Czar schema={schema} />;
}
