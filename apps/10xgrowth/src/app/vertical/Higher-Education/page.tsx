import HigherEducation from "@/views/HigherEducation";
import { higherEdMeta } from "@/content/higher-education";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(higherEdMeta);

export default function Page() {
  return <HigherEducation />;
}
