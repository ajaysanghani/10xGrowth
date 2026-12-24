import SpecialistProfile from "@/views/SpecialistProfile";
import { parth } from "@/content/specialists";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(parth.meta, { src: parth.photo, alt: parth.name });

export default function Page() {
  return <SpecialistProfile person={parth} />;
}
