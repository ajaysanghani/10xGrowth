import type { AppConfig } from "@platform/config";
import logoImg from "@/assets/logo.png";
import { JOIN_US_HREF, publishedStories } from "@/content/shared";

export const appConfig: AppConfig = {
  slug: "10xgrowth",
  name: "10xGrowth",
  domain: "10xgrowth.com",
  logo: logoImg,
  email: "info@10xgrowth.com",
  navLinks: [
    { label: "Studio", href: "/studio" },
    { label: "How it works", href: "/#how-it-works" },
    ...(publishedStories.length > 0 ? [{ label: "Stories", href: "/#stories" }] : []),
    { label: "Team", href: "/#team" },
    { label: "Join us", href: JOIN_US_HREF },
  ],
};
