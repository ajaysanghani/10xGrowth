import SpecialistProfile from "@/views/SpecialistProfile";
import { santosh } from "@/content/specialists";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(santosh.meta, { src: santosh.photo, alt: santosh.name });

export default function Page() {
  return <SpecialistProfile person={santosh} />;
}
