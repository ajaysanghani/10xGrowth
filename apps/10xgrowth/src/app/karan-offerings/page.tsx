import Offerings from "@/views/Offerings";
import { karanOfferings } from "@/content/offerings";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(karanOfferings.meta, { src: karanOfferings.person.photo, alt: karanOfferings.person.name });

export default function Page() {
  return <Offerings offerings={karanOfferings} />;
}
