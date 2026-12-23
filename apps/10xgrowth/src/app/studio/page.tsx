import Studio from "@/views/Studio";
import { studioMeta } from "@/content/studio";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(studioMeta);

export default function Page() {
  return <Studio />;
}
