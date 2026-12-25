import SpecialistProfile from "@/views/SpecialistProfile";
import { karan } from "@/content/specialists";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(karan.meta, { src: karan.photo, alt: karan.name });

export default function Page() {
  return <SpecialistProfile person={karan} />;
}
