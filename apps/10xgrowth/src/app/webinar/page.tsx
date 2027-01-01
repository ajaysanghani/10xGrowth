import Webinars from "@/views/Webinars";
import { webinarsMeta } from "@/content/webinars";
import { pageMetadata } from "@/lib/page-metadata";

// Past webinars drop off the page within the hour.
export const revalidate = 3600;

export const metadata = pageMetadata(webinarsMeta);

export default function Page() {
  return <Webinars />;
}
