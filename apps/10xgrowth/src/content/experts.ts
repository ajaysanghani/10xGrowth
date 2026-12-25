import type { CtaContent, FitPair, LinkItem, PageMeta } from "./types";
import { discoveryMeet } from "./shared";

export const expertsMeta: PageMeta = {
  title: "Experts Who Work Beside Your Team | 10xGrowth",
  description:
    "Add a Lead Accelerator and specialists in strategy, brand, marketing, Zoho, WhatsApp and AI to the team you already have, for a sprint, a quarter or longer.",
  path: "/experts",
};

export const expertsHero = {
  h1: "Senior people, working beside yours",
  sub: "Your team keeps its place and what it knows. We add a Lead Accelerator to own the outcome, and specialists for the parts nobody has the time or training for.",
};

export const expertsFit: { heading: string; pairs: FitPair[] } = {
  heading: "Who does what",
  pairs: [
    { bring: "People who know your customers and your history", add: "A Lead Accelerator who owns the outcome, start to finish" },
    { bring: "One person who can decide and approve", add: "Specialists for one job at a time, from Zoho to brand design" },
    { bring: "The daily running of the business", add: "Notes, files and decisions your team keeps after we step back" },
  ],
};

export const expertsPeople = {
  heading: "The people who'd join yours",
  intro: "Everyone here has their own page, with their background and the work they do.",
};

/** Pages where one of the experts explains how they work. */
export const expertsWays: { heading: string; items: { title: string; line: string; link: LinkItem }[] } = {
  heading: "Go deeper with one of them",
  items: [
    {
      title: "Growth systems with Ajay Sanghani",
      line: "Founder coaching, team workshops and hands-on growth projects.",
      link: { label: "How Ajay works", href: "/Ajay-Sanghani-Growth-Systems" },
    },
    {
      title: "Innovation, strategy and leadership with David Wittenberg",
      line: "Executive coaching, training and guided projects for senior teams.",
      link: { label: "How David works", href: "/David-Innovation-Strategy-Leadership" },
    },
    {
      title: "Innovation and AI workshops",
      line: "Formats from a one-hour keynote to a 13-week project, with prices.",
      link: { label: "See the formats", href: "/David-Workshop" },
    },
    {
      title: "Zoho and WhatsApp with Karan Grover",
      line: "Setup, training for each role and support as you grow.",
      link: { label: "How Karan works", href: "/Karan-Zoho-Whatsapp" },
    },
  ],
};

export const expertsCta: CtaContent = {
  heading: "Who is your team missing?",
  body: "Tell us about the people you have. In a free Discovery Meet we'll suggest who could join them, and for how long.",
  primary: discoveryMeet,
};
