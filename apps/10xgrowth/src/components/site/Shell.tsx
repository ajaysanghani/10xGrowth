import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import type { LinkItem } from "@/content/types";
import { jsonLd } from "@/lib/json-ld";
import { MobileCtaBar } from "./MobileCtaBar";

/** Header, main, footer and the sticky phone button around every page but the home page. */
export function Shell({
  schema,
  phoneCta,
  condensedFooter,
  children,
}: {
  /** schema.org data for search engines. */
  schema?: unknown;
  phoneCta?: LinkItem;
  /** For /ecosystem: leaves out the footer's link to that same page. */
  condensedFooter?: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      {schema !== undefined && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />}
      <Navigation />
      <main id="main">{children}</main>
      <Footer condensed={condensedFooter} />
      {phoneCta && <MobileCtaBar link={phoneCta} />}
    </>
  );
}
