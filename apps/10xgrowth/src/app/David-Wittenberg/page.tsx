import SpecialistProfile from "@/views/SpecialistProfile";
import { david } from "@/content/specialists";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(david.meta, { src: david.photo, alt: david.name });

export default function Page() {
  return <SpecialistProfile person={david} />;
}
