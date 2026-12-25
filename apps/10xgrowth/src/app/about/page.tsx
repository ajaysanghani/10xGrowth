import About from "@/views/About";
import { aboutMeta } from "@/content/about";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(aboutMeta);

export default function Page() {
  return <About />;
}
