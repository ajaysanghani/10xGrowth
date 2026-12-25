import Approach from "@/views/Approach";
import { ajayApproach } from "@/content/approaches";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(ajayApproach.meta, { src: ajayApproach.person.photo, alt: ajayApproach.person.name });

export default function Page() {
  return <Approach approach={ajayApproach} />;
}
