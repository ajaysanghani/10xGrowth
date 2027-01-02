import type { LinkItem } from "./types";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF, WHATSAPP_HREF, additions, joinEcosystem, partners, publishedStories } from "./shared";

/** Header links beside the "What we add" menu, in order. */
export const navLinks: LinkItem[] = [
  { label: "How it works", href: "/#how-it-works" },
  ...(publishedStories.length > 0 ? [{ label: "Stories", href: "/#stories" }] : []),
  { label: "About", href: "/about" },
  joinEcosystem,
];

/** Footer links beside the logo, six at most. */
export const footerMainLinks: LinkItem[] = [
  ...additions.map((a) => ({ label: a.name, href: a.href })),
  ...(publishedStories.length > 0 ? [{ label: "Stories", href: "/#stories" }] : []),
  { label: "About", href: "/about" },
];

/** Footer links under "More". Email, privacy and terms are in the last line, from `site.config.ts`. */
export const footerColumns: { heading: string; links: LinkItem[] }[] = [
  {
    heading: "Services",
    links: [
      { label: "Zoho Business Operating System", href: "/services/zoho-business-operating-system" },
      { label: "WhatsApp Growth Engine", href: "/services/whatsapp-growth-engine" },
      { label: "Performance marketing", href: "/services/performance-marketing" },
      { label: "Instagram Brand Story", href: "/services/instagram-brand-story" },
      { label: "Growth Operating System", href: "/services/growth-operating-system" },
      { label: "Innovation and AI workshops", href: "/David-Workshop" },
      { label: "Higher education", href: "/vertical/Higher-Education" },
    ],
  },
  { heading: "Partners", links: partners.map((p) => ({ label: p.name, href: p.href })) },
  {
    heading: "Company",
    links: [
      { label: "Webinars", href: "/webinar" },
      { label: "Your first 90 days", href: "/first-90-days" },
      joinEcosystem,
    ],
  },
  {
    heading: "Talk to us",
    links: [
      { label: CONTACT_PHONE_DISPLAY, href: CONTACT_PHONE_HREF },
      { label: "Chat on WhatsApp", href: WHATSAPP_HREF },
    ],
  },
];
