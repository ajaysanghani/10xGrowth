import "server-only";
import { defineSiteConfig } from "@sasarjan/web-core/config";

/**
 * Settings for the shared SaSarjan ecosystem footer band and the /ecosystem page
 * (@sasarjan/web-core). Server code only: the config module bundles zod.
 * No `cocreator` destination yet, so "Become a CoCreator" stays hidden.
 */
export const site = defineSiteConfig({
  siteId: "10xgrowth",
  introduction: {
    ctas: [
      { label: "Explore Studio on Demand", href: "/studio", variant: "primary" },
      { label: "Book a Discovery Meet", href: "/#contact", variant: "secondary" },
    ],
  },
});
