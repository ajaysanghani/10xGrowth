import Experts from "@/views/Experts";
import { expertsMeta } from "@/content/experts";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(expertsMeta);

export default function Page() {
  return <Experts />;
}
