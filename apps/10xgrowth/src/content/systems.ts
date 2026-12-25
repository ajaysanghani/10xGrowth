import type { CtaContent, FitPair, LinkItem, PageMeta } from "./types";
import { discoveryMeet } from "./shared";

export const systemsMeta: PageMeta = {
  title: "Systems That Fit Your Team: Zoho, WhatsApp, Cloud | 10xGrowth",
  description:
    "10xGrowth sets up Zoho, WhatsApp, project tools and cloud around how your team works, connects them to the tools you keep, and trains the people who'll use them.",
  path: "/systems",
};

export const systemsHero = {
  h1: "Systems that fit how your team already works",
  sub: "Keep the tools people like. We connect them, replace the ones that hold you back, and train your team until they can run it without us.",
};

export const systemsFit: { heading: string; pairs: FitPair[] } = {
  heading: "Your way of working stays yours",
  pairs: [
    { bring: "The way work moves through your team today", add: "A map of it, and the fixes worth making first" },
    { bring: "Your data, in whatever shape it's in", add: "Cleaning, moving and connecting it" },
    { bring: "The people who'll use it every day", add: "Training on the screens they need, and help afterwards" },
  ],
};

export const systemsList = {
  heading: "What we set up",
  // Name and logo come from `partners` in shared.ts.
  lines: {
    Zoho: "Sales, accounts, support and HR on one set of connected apps. 10xGrowth is a Zoho Authorized Partner.",
    AiSensy: "WhatsApp for a whole team: campaigns, a shared inbox, chatbots and links to your CRM.",
    TeamTrace: "Projects, timesheets and capacity in one place, for businesses that sell their people's time.",
    Yotta: "Cloud, GPUs and data centres in India, sized for what you need to run.",
    "Element 31": "Czar, a sealed AI appliance that runs on your own premises, for banks, insurers and large enterprises.",
  } as Record<string, string>,
  order: ["Zoho", "AiSensy", "TeamTrace", "Yotta", "Element 31"],
};

export const systemsServices: { heading: string; items: { title: string; line: string; link: LinkItem }[] } = {
  heading: "Put together for a purpose",
  items: [
    {
      title: "Zoho Business Operating System",
      line: "Your sales, finance, HR and support apps set up as one.",
      link: { label: "See what's included", href: "/services/zoho-business-operating-system" },
    },
    {
      title: "WhatsApp Growth Engine",
      line: "Campaigns, replies and follow-ups that run on time.",
      link: { label: "See how it works", href: "/services/whatsapp-growth-engine" },
    },
    {
      title: "Growth Operating System",
      line: "The rhythm around the tools: priorities, reviews and decisions.",
      link: { label: "See the five areas", href: "/services/growth-operating-system" },
    },
  ],
};

export const systemsProvider = {
  heading: "Have a product our clients should know?",
  line: "We work with companies whose tools solve a real problem for growing teams.",
  link: { label: "Join as a solution provider", href: "/join?role=solution-provider#apply" },
};

export const systemsCta: CtaContent = {
  heading: "Show us the spreadsheet everyone depends on",
  body: "Bring it to a free Discovery Meet. We'll tell you what to connect, what to replace and what to leave alone.",
  primary: discoveryMeet,
};
