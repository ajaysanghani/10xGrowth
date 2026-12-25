import Approach from "@/views/Approach";
import { karanApproach } from "@/content/approaches";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(karanApproach.meta, { src: karanApproach.person.photo, alt: karanApproach.person.name });

export default function Page() {
  return <Approach approach={karanApproach} />;
}
