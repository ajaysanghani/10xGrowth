import Offerings from "@/views/Offerings";
import { davidOfferings } from "@/content/offerings";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(davidOfferings.meta, { src: davidOfferings.person.photo, alt: davidOfferings.person.name });

export default function Page() {
  return <Offerings offerings={davidOfferings} />;
}
