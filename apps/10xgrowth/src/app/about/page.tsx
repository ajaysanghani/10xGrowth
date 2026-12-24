import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/page-metadata";
import About from "@/views/About";

export const metadata: Metadata = {
  title: "About Us | Our Team and Story",
  description:
    "Meet the team behind 10xGrowth: 25 experts helping 50 clients achieve breakthrough business growth through strategy, innovation and execution.",
  alternates: { canonical: "https://10xgrowth.com/about" },
  openGraph: {
    images: [defaultShareImage],
    url: "https://10xgrowth.com/about",
    title: "About 10xGrowth | Our Team and Story",
    description:
      "25 experts helping 50 clients achieve breakthrough business growth through strategy, innovation, and execution.",
  },
};

export default function Page() {
  return <About />;
}
