import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/page-metadata";
import HigherEducation from "@/views/HigherEducation";

export const metadata: Metadata = {
    title: "Higher Education",
    description:
        "10xGrowth helps Higher Education Institutions produce work-ready graduates and high-impact research. Led by Prof. David Wittenberg.",
    alternates: {
        canonical: "https://10xgrowth.com/vertical/Higher-Education",
    },
    openGraph: {
        images: [defaultShareImage],
        title: "Taking Higher Education Institutions to the Next Level",
        description:
            "Transform your HEI with faculty development, curriculum design, research planning, and stakeholder relations — led by Prof. David Wittenberg.",
        type: "website",
        url: "https://10xgrowth.com/vertical/Higher-Education",
    },
    twitter: {
        images: [defaultShareImage.url],
        card: "summary_large_image",
        title: "Higher Education",
        description:
            "Helping Indian HEIs reach world-class standards — led by Prof. David Wittenberg, Chief Innovation Officer at 10xGrowth.",
    },
};

export default function Page() {
    return <HigherEducation />;
}
