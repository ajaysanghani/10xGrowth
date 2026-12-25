import SpecialistProfile from "@/views/SpecialistProfile";
import { ajay } from "@/content/specialists";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(ajay.meta, { src: ajay.photo, alt: ajay.name });

export default function Page() {
  return <SpecialistProfile person={ajay} />;
}
