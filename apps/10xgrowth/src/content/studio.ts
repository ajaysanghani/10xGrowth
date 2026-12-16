import { Building2, HeartHandshake, Rocket, Sprout } from "lucide-react";
import type { Audience, CtaContent, HeroContent, LadderStep, LinkItem, PageMeta, Step } from "./types";
import { discoveryMeet } from "./shared";

export const studioMeta: PageMeta = {
  title: "10xGrowth Studio: Vision, Product, Story and Revenue",
  description:
    "Plug in a growth studio led by one Lead Accelerator. Sprints and quarterly projects, priced by value. 25 experts, 50 clients.",
  path: "/studio",
};

export const studioHero: HeroContent = {
  eyebrow: "10xGrowth Studio",
  h1: "One Lead Accelerator. A whole growth team behind them.",
  sub: "Plug in a studio that thinks, builds and sells with you, a sprint or a quarter at a time, without adding headcount.",
  cta: discoveryMeet,
  link: { label: "How it works ↓", href: "#how-it-works" },
};

export const studioSubnav: LinkItem[] = [
  { label: "Studios", href: "#studios" },
  { label: "Engine", href: "#engine" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Journey", href: "#journey" },
  { label: "Proof", href: "#proof" },
];

export const studioAudiences: Audience[] = [
  { title: "Startups", line: "From idea to first revenue, with a team you couldn't hire yet.", icon: Rocket },
  { title: "SMEs", line: "A senior growth team on tap, for the next stage of the business.", icon: Building2 },
  { title: "Non-profits", line: "Clearer programmes, a stronger story and steadier funding.", icon: HeartHandshake },
  { title: "Incubators", line: "Offer the Studio to your whole cohort, through one partner.", icon: Sprout },
];

export const studioEngine = {
  heading: "Every studio runs on the same engine.",
  line: "Specialists join when the work needs them and step back when it doesn't.",
};

export const studioHowItWorks = {
  heading: "One lead. The right team. Every time.",
  items: [
    { title: "Your Lead Accelerator owns the outcome, from the first meet to the last report." },
    { title: "They bring in the studios and specialists the work needs." },
    { title: "AI tools take the repeat work, so people spend their time on thinking." },
    { title: "Every decision and asset goes into your Central Memory." },
  ] satisfies Step[],
};

export const studioJourney = {
  heading: "Start with a conversation. Stay for the results.",
  items: [
    { title: "Discovery Meet", tag: "Free", line: "Free, one or more, to understand where you are." },
    { title: "Growth Sprint", tag: "2 hours", line: "2 hours, paid. Priorities and a plan you can act on next week." },
    { title: "Quarterly Project", tag: "3 months+", line: "3 months minimum. Your studio team builds, ships and measures." },
    { title: "Renew", tag: "Renew", line: "Quarter by quarter, as long as it's working." },
  ] satisfies Step[],
  priceLine: "Priced by the value we agree to deliver and the time it takes.",
};

export const studioMemory = {
  heading: "Your Central Memory stays yours.",
  body: "Every plan, decision, asset and lesson goes into one shared record, kept in tools you already use, like Notion. When a quarter ends, the memory stays with you, so nothing has to be explained twice.",
};

export const studioLadder = {
  heading: "Wherever you are, there's a next step.",
  items: [
    { name: "Bharat SaSarjan", line: "For student teams launching their own business." },
    { name: "Incubator.in", line: "For startups getting off the ground." },
    { name: "10xGrowth Studio", line: "For organisations ready to scale.", current: true },
  ] satisfies LadderStep[],
};

export const studioCta: CtaContent = {
  heading: "Let's co-create your growth.",
  body: "Start with a free Discovery Meet. We'll tell you honestly whether a Sprint makes sense.",
  primary: discoveryMeet,
};
