import type { DotLabel } from "@/components/brand/Kolam";
import type { CtaContent, FitPair, PageMeta, Step, Strand } from "./types";
import { CONTACT_EMAIL, PRICE_LINE, SITE_DESCRIPTION, WHATSAPP_HREF, discoveryMeet, growthSprintTag } from "./shared";

export const homeMeta: PageMeta = {
  title: "10xGrowth: Experts, Systems and AI Agents for Your Team",
  description: SITE_DESCRIPTION,
  path: "",
};

export const homeHero = {
  h1: ["Grow with the team you have.", "We bring the rest."],
  // The four additions sit between `before` and `after`, see components/home/Hero.tsx.
  before: "10xGrowth adds",
  after:
    "around your own people and tools. You keep what works, and one Lead Accelerator holds the rest together.",
  caption: "The dots are your people and tools. The lines are what we add.",
  playHint: "Press play to see how it works.",
  drawing:
    "A kolam: sixteen dots stand for a client's own people and tools, from sales and accounts to email and WhatsApp. Four coloured lines, for experts, systems, AI agents and Studio on Demand, weave around every dot.",
};

/** The film behind the play button. Both cuts are filmed from this page with scripts/film-home.cjs: film again when the page changes. */
export const homeFilm = {
  title: "The idea in half a minute",
  button: "Watch the film, half a minute long",
  wide: "/film/10xgrowth-wide.mp4",
  tall: "/film/10xgrowth-tall.mp4",
  /** What happens in it, for people who can't see it. */
  description:
    "A silent film. It opens with the 10xGrowth logo and the words Welcome to 10xGrowth. Lines for experts, systems, AI agents and Studio on Demand draw themselves around the dots of a client's own team. Someone taps what their team is short of, and sees who would join. Then: the four things we add, what each kind of client already knows, and the three steps to start. It ends with a QR code that opens WhatsApp, the number +91 99870 01201 and the email team@10xgrowth.com.",
  next: { label: "Plan your first 90 days", href: "/first-90-days" },
};

/** One label per dot in the hero, row by row. Eight letters is the most that fits between the lines. */
export const heroDots: DotLabel[] = [
  { text: "You", kind: "people" },
  { text: "Sales", kind: "people" },
  { text: "Website", kind: "tool" },
  { text: "Email", kind: "tool" },
  { text: "Accounts", kind: "people" },
  { text: "CRM", kind: "tool" },
  { text: "HR", kind: "people" },
  { text: "Excel", kind: "tool" },
  { text: "Ops", kind: "people" },
  { text: "Support", kind: "people" },
  { text: "Files", kind: "tool" },
  { text: "WhatsApp", kind: "tool" },
  { text: "Stock", kind: "tool" },
  { text: "Delivery", kind: "people" },
  { text: "Billing", kind: "tool" },
  { text: "Design", kind: "people" },
];

export type GapId = "direction" | "offer" | "brand" | "leads" | "crm" | "whatsapp" | "time" | "projects" | "cloud";

export interface Gap {
  /** Used in links to the planner, for example /first-90-days?gaps=leads,crm */
  id: GapId;
  /** The word shown in the grid: two lines at most, eight letters a line, or it touches the drawing on phones. */
  word: string;
  /** The same word in the middle of a sentence, for the enquiry form. */
  say: string;
  strand: Strand;
  name: string;
  line: string;
  href: string;
}

export const gapFinder = {
  heading: "What is your team short of?",
  intro: "Tap the gaps. Everything else is yours and stays as it is.",
  exampleNote: "This is an example. Tap any word to change it.",
  resultHeading: "Here's what we'd add",
  empty: "Nothing marked yet. Tap a word and we'll show who or what would join your team.",
  button: "Book a Discovery Meet about this",
  planLink: "See a 90-day plan for this",
  /** Positions marked before the visitor touches anything. */
  example: [3, 4],
};

/** Nine places, three rows of three. */
export const gaps: Gap[] = [
  {
    id: "direction",
    word: "Direction",
    say: "direction",
    strand: "studio",
    name: "Vision Studio",
    line: "Ajay Sanghani or David Wittenberg works with you on a strategy the whole team can read on one page.",
    href: "/studio/vision",
  },
  {
    id: "offer",
    word: "The right offer",
    say: "the right offer",
    strand: "studio",
    name: "Product Studio",
    line: "One offer, shaped around a real problem and tested with real customers.",
    href: "/studio/product",
  },
  {
    id: "brand",
    word: "Brand",
    say: "brand",
    strand: "studio",
    name: "Story Studio",
    line: "Lavanya Pathak on brand and design, Spandana Reddy on Instagram.",
    href: "/studio/story",
  },
  {
    id: "leads",
    word: "Leads",
    say: "leads",
    strand: "studio",
    name: "Revenue Studio",
    line: "Parth Shah on ads, search and conversion, with a pipeline you can check every week.",
    href: "/studio/revenue",
  },
  {
    id: "crm",
    word: "CRM and accounts",
    say: "CRM and accounts",
    strand: "systems",
    name: "Zoho, set up around you",
    line: "Santosh Pawaskar moves your data in and connects sales with accounts.",
    href: "/partner/zoho",
  },
  {
    id: "whatsapp",
    word: "WhatsApp replies",
    say: "WhatsApp replies",
    strand: "systems",
    name: "WhatsApp through AiSensy",
    line: "Karan Grover sets up the official API, a team inbox and the follow-ups.",
    href: "/partner/aisensy",
  },
  {
    id: "time",
    word: "Time",
    say: "time for repeat work",
    strand: "agents",
    name: "An AI agent",
    line: "It takes the work that repeats. Arnab Som builds it into your tools, with one of your people in charge.",
    href: "/ai-agents",
  },
  {
    id: "projects",
    word: "Project tracking",
    say: "project tracking",
    strand: "systems",
    name: "TeamTrace",
    line: "Projects, timesheets and capacity in one place, starting with one team.",
    href: "/partner/teamtrace",
  },
  {
    id: "cloud",
    word: "Cloud and AI",
    say: "cloud or private AI",
    strand: "systems",
    name: "Yotta or Element 31",
    line: "Cloud and GPUs hosted in India, or an AI appliance on your own premises.",
    href: "/systems",
  },
];

export const homeAdditions = {
  heading: "Four things we add around your team",
  experts: "Lead Accelerators own the outcome. Specialists do one thing well, then step back when it's done.",
  systems: "Set up around how your team already works, and connected to the tools you want to keep.",
  agents: "They take on follow-ups, reports and first drafts. A person on your team stays in charge.",
  studio: "Four studios you can call in for a two-hour sprint or a full quarter.",
};

export const homeAudiences: { heading: string; intro: string; pairs: FitPair[] } = {
  heading: "Your team already knows the hard part",
  intro: "Nobody outside can learn your customers, your craft or your cause in a week. So we start from what your people know.",
  pairs: [
    { label: "Startups", bring: "You know the idea better than anyone.", add: "Senior help you can't hire full time yet." },
    { label: "SMEs", bring: "You know your customers by name.", add: "Systems and specialists, so you can serve more of them." },
    { label: "Enterprises", bring: "You know the process and the people inside it.", add: "AI, cloud and innovation specialists for the projects your teams have no room for." },
    { label: "Non-profits", bring: "You know the cause and the community.", add: "A clearer story, better systems and a funding plan." },
    { label: "Incubators", bring: "You know your founders.", add: "A studio the whole cohort can call on." },
  ],
};

export const homeSteps = {
  heading: "Start small, with your own people in the room",
  items: [
    {
      title: "Discovery Meet",
      tag: "Free",
      line: "We ask what your team does well and where it's stretched. One meeting, or more if you need them.",
    },
    {
      title: "Growth Sprint",
      tag: growthSprintTag,
      line: "A working session with your Lead Accelerator and your people. You leave with priorities and a plan.",
    },
    {
      title: "Quarterly Project",
      tag: "3 months minimum",
      line: "Our people and yours build it, ship it and measure it. Then you renew quarter by quarter, if it's working.",
    },
  ] satisfies Step[],
  priceLine: PRICE_LINE,
  planLink: { label: "See what your first 90 days could look like", href: "/first-90-days" },
};

export const homeCta: CtaContent & { newsletterLine: string; email: string } = {
  heading: "Let's grow together.",
  body: "Tell us what your team does well and where it's stretched. We'll start with a free Discovery Meet.",
  primary: discoveryMeet,
  secondary: { label: "Chat on WhatsApp", href: WHATSAPP_HREF },
  newsletterLine: "Monthly notes on growth, by email.",
  email: CONTACT_EMAIL,
};
