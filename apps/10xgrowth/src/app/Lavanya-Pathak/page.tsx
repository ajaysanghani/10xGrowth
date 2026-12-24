import SpecialistProfile from "@/views/SpecialistProfile";
import { lavanya } from "@/content/specialists";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(lavanya.meta, { src: lavanya.photo, alt: lavanya.name });

export default function Page() {
  return <SpecialistProfile person={lavanya} />;
}
