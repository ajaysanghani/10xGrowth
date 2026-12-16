import Home from "@/views/Home";
import { homeMeta } from "@/content/home";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(homeMeta);

export default function Page() {
  return <Home />;
}
