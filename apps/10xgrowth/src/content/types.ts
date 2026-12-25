import type { StaticImageData } from "next/image";
import type { LucideIcon } from "lucide-react";

/** The four things 10xGrowth adds. Each has its own colour everywhere on the site. */
export type Strand = "experts" | "systems" | "agents" | "studio";

export interface LinkItem {
  label: string;
  href: string;
}

export interface PageMeta {
  title: string;
  description: string;
  path: string;
}

export interface Addition {
  strand: Strand;
  name: string;
  href: string;
  /** One line for the menu. */
  short: string;
}

/** "You bring" on the left, "We add" on the right. */
export interface FitPair {
  bring: string;
  add: string;
  /** Shown above the pair when each row is for a different kind of reader. */
  label?: string;
  /** Overrides the table's colour for this row. */
  strand?: Strand;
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

export interface IconCard {
  title: string;
  icon: LucideIcon;
  line: string;
}

export interface Faq {
  q: string;
  a: string;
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
  /** What people call them, when it isn't the first word of the name. */
  called?: string;
  role: string;
  /** What they are good at, in one plain line. */
  line: string;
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
