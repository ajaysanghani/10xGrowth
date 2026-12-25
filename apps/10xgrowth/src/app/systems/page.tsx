import Systems from "@/views/Systems";
import { systemsMeta } from "@/content/systems";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(systemsMeta);

export default function Page() {
  return <Systems />;
}
