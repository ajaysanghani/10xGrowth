import type { StaticImageData } from "next/image";
import type { LucideIcon } from "lucide-react";

export type Accent = "blue" | "green" | "orange" | "yellow";

export interface LinkItem {
  label: string;
  href: string;
}

export interface PageMeta {
  title: string;
  description: string;
  path: string;
}

export interface HeroContent {
  eyebrow: string;
  h1: string;
  sub: string;
  cta: LinkItem;
  link: LinkItem;
}

export interface Audience {
  title: string;
  line: string;
  icon: LucideIcon;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Partner {
  name: string;
  line: string;
  /** Our own page about the partner, never the partner's site. */
  href: string;
  logo: StaticImageData;
}

export interface ClientLogo {
  name: string;
  logo: StaticImageData;
}

export interface Studio {
  slug: "vision" | "product" | "story" | "revenue";
  name: string;
  altName?: string;
  question: string;
  line: string;
  weDo: string;
  youGet: string;
  accent: Accent;
  related?: LinkItem[];
}

export interface EngineItem {
  name: string;
  href?: string;
}

export interface Step {
  title: string;
  tag?: string;
  line?: string;
}

export interface Story {
  client: string;
  result: string;
  story: string;
  href?: string;
  logo?: StaticImageData;
  /** Placeholder stories are kept in the content file but never shown on the site. */
  isPlaceholder: boolean;
}

export interface TeamMember {
  name: string;
  role: string;
  group: "lead" | "specialist";
  photo: StaticImageData;
  linkedin?: string;
  profile?: string;
}

export interface LadderStep {
  name: string;
  line: string;
  current?: boolean;
}

export interface CtaContent {
  heading: string;
  body: string;
  primary: LinkItem;
  secondary?: LinkItem;
}
