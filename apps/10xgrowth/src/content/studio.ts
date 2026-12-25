import type { CtaContent, FitPair, LadderStep, LinkItem, PageMeta, Step } from "./types";
import { PRICE_LINE, discoveryMeet, growthSprintTag } from "./shared";

export const studioMeta: PageMeta = {
  title: "Studio on Demand: Vision, Product, Story and Revenue | 10xGrowth",
  description:
    "Four studios your own team can call on for a two-hour sprint or a full quarter: vision, product, story and revenue. Start with a free Discovery Meet.",
  path: "/studio",
};

export const studioHero = {
  h1: "A studio your own team can call on",
  sub: "Studio on Demand is four studios, for vision, product, story and revenue. Bring one in for a two-hour sprint or a full quarter. They work with your people, and the plans, files and know-how stay with you.",
  moreLink: { label: "How it works", href: "#how-it-works" } satisfies LinkItem,
};

export const studioList = {
  heading: "Four studios, each with one question to answer",
};

export const studioFit: { heading: string; pairs: FitPair[] } = {
  heading: "How we work beside your team",
  pairs: [
    { bring: "Knowledge of your customers, market and people", add: "Methods and experience from other sectors" },
    { bring: "The decisions", add: "Options, numbers and a clear recommendation" },
    { bring: "One person who works with us each week", add: "A Lead Accelerator who owns the outcome" },
    { bring: "The relationships", add: "Specialists and AI agents for the work around them" },
  ],
};

export const studioEngine = {
  heading: "Every studio runs on the same engine",
  line: "Specialists join when the work needs them and step back when it doesn't. AI agents take the repeat work.",
};

export const studioJourney = {
  heading: "Start with a conversation, stay for the results",
  items: [
    { title: "Discovery Meet", tag: "Free", line: "One meeting or more, to understand where you are." },
    { title: "Growth Sprint", tag: growthSprintTag, line: "Priorities and a plan your team can act on next week." },
    { title: "Quarterly Project", tag: "3 months+", line: "Our people and yours build, ship and measure." },
    { title: "Renew", line: "Quarter by quarter, as long as it's working." },
  ] satisfies Step[],
  priceLine: PRICE_LINE,
};

export const studioMemory = {
  heading: "Your Central Memory stays yours",
  body: "Every plan, decision, file and lesson goes into one shared record, kept in tools you already use, like Notion. When a quarter ends, the memory stays with your team, so nothing has to be explained twice.",
};

export const studioLadder = {
  heading: "Wherever you are, there's a next step",
  items: [
    { name: "Bharat SaSarjan", line: "For student teams launching their own business." },
    { name: "Incubator.in", line: "For startups getting off the ground." },
    { name: "10xGrowth", line: "For organisations with a team, ready for the next stage.", current: true },
  ] satisfies LadderStep[],
};

export const studioCta: CtaContent = {
  heading: "Which question is your team stuck on?",
  body: "Start with a free Discovery Meet. We'll tell you honestly whether a Sprint makes sense.",
  primary: discoveryMeet,
};
