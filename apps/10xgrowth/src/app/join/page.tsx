import Join from "@/views/Join";
import { joinMeta } from "@/content/join";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(joinMeta);

export default function Page() {
  return <Join />;
}
