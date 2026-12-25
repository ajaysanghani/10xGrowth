import First90Days from "@/views/First90Days";
import { planMeta } from "@/content/first-90-days";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(planMeta);

export default function Page() {
  return <First90Days />;
}
