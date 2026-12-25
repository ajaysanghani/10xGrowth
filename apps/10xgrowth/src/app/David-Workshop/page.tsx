import Workshops from "@/views/Workshops";
import davidImage from "@/assets/david.jpeg";
import { workshopsMeta } from "@/content/workshops";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(workshopsMeta, { src: davidImage, alt: "Prof. David Wittenberg" });

export default function Page() {
  return <Workshops />;
}
