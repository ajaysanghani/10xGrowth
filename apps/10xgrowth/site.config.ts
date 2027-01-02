import "server-only";
import { defineSiteConfig } from "@sasarjan/web-core/config";
import { footerColumns, footerMainLinks } from "@/content/nav";
import { CONTACT_EMAIL } from "@/content/shared";

/**
 * Settings for the shared SaSarjan footer and the /ecosystem page (@sasarjan/web-core).
 *
 * Where to change 10xGrowth's own footer content:
 * - links: `footerMainLinks` and `footerColumns` in `src/content/nav.ts`
 * - email, phone and WhatsApp number: `src/content/shared.ts`
 * - the line under the logo, privacy and terms: here
 * - WhatsApp invite line: here, with `labels: { communityText: "…" }` (the family's line until then)
 * - "Made in India, for teams anywhere.": `src/components/Footer.tsx`
 * The design, family logos, Bharat SaSarjan banner and WhatsApp community link come from web-core.
 *
 * Server code only: the config module bundles zod.
 * No `cocreator` destination yet, so "Become a CoCreator" stays hidden.
 */
export const site = defineSiteConfig({
  siteId: "10xgrowth",
  footer: {
    mainLinks: footerMainLinks,
    siteLinks: footerColumns,
    contactEmail: CONTACT_EMAIL,
    policyLinks: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of service", href: "/terms" },
    ],
  },
  // The line under this site's logo in the footer. The other six taglines come from web-core.
  ecosystem: {
    overrides: { "10xgrowth": { tagline: "scaling organisations" } },
  },
  introduction: {
    ctas: [
      { label: "Explore Studio on Demand", href: "/studio", variant: "primary" },
      { label: "Book a Discovery Meet", href: "/#contact", variant: "secondary" },
    ],
  },
});
