import Approach from "@/views/Approach";
import { davidApproach } from "@/content/approaches";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(davidApproach.meta, { src: davidApproach.person.photo, alt: davidApproach.person.name });

export default function Page() {
  return <Approach approach={davidApproach} />;
}
