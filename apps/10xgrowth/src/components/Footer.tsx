import { SharedFooter } from "@sasarjan/web-core";
import { site } from "../../site.config";
import { SiteLink } from "./site/SiteLink";

/** The shared SaSarjan footer with 10xGrowth's logo and links, set in `site.config.ts`. */
export function Footer({ condensed = false }: { condensed?: boolean }) {
  return (
    <SharedFooter
      variant="lean"
      site={site}
      linkComponent={SiteLink}
      condensed={condensed}
      notice="Made in India, for teams anywhere."
    />
  );
}
