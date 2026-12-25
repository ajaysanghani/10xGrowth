import SpecialistProfile from "@/views/SpecialistProfile";
import { arnab } from "@/content/specialists";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(arnab.meta, { src: arnab.photo, alt: arnab.name });

export default function Page() {
  return <SpecialistProfile person={arnab} />;
}
