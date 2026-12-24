import SpecialistProfile from "@/views/SpecialistProfile";
import { spandana } from "@/content/specialists";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(spandana.meta, { src: spandana.photo, alt: spandana.name });

export default function Page() {
  return <SpecialistProfile person={spandana} />;
}
