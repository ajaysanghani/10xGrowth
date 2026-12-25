import Offerings from "@/views/Offerings";
import { ajayOfferings } from "@/content/offerings";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(ajayOfferings.meta, { src: ajayOfferings.person.photo, alt: ajayOfferings.person.name });

export default function Page() {
  return <Offerings offerings={ajayOfferings} />;
}
