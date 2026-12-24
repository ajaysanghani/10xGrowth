import AicAnushakti from "@/views/AicAnushakti";
import { aicMeta } from "@/content/aic-anushakti";
import { pageMetadata } from "@/lib/page-metadata";
import aicLogo from "@/assets/trusted-logos/aic-anushakti.png";

export const metadata = pageMetadata(aicMeta, { src: aicLogo, alt: "AIC Anushakti logo" });

export default function Page() {
  return <AicAnushakti />;
}
