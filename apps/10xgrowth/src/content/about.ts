import type { CtaContent, PageMeta } from "./types";
import { CLIENT_COUNT, EXPERT_COUNT, discoveryMeet } from "./shared";

export const aboutMeta: PageMeta = {
  title: "About 10xGrowth: We Back the Team You Already Have",
  description:
    "10xGrowth adds experts, systems, AI agents and Studio on Demand to teams that know their business. Based in India, with experience in over ten countries.",
  path: "/about",
};

export const aboutHero = {
  h1: "We back the team you already have",
  sub: "We think the people inside a business know it best. What they run short of is time, tools or one particular skill. For over a decade, we've been bringing that part.",
};

export const aboutFacts = [
  { value: String(EXPERT_COUNT), label: "experts" },
  { value: String(CLIENT_COUNT), label: "clients" },
  { value: "15+", label: "years of experience" },
  { value: "10+", label: "countries" },
];

export const aboutKolam = {
  heading: "Why there are dots on every page",
  paragraphs: [
    "The drawings on this site are based on kolam, made with rice flour at doorsteps across south India. The dots go down first. Then lines loop around them until every dot is held, and each line comes back to where it began.",
    "Nobody moves the dots to make the drawing easier. We try to treat a client's team the same way: start with the people and tools that are there, and draw around them.",
  ],
};

export const aboutWays = {
  heading: "What that means in practice",
  items: [
    { title: "We ask before we advise", line: "Every organisation has its own challenges and openings. We take the time to understand yours first." },
    { title: "We fix today with next year in mind", line: "A solution should help now, and still be useful when you're twice the size." },
    { title: "We leave things behind", line: "Plans, files, systems and skills stay with your team when we step back." },
  ],
};

export const aboutWorld = {
  heading: "From India, for teams anywhere",
  body: "Most of our clients are in India today. Working beside a team, on video or in the same room, suits any country, and we want to do more of it outside India.",
};

export const aboutFounder = {
  heading: "Who started it",
  name: "Ajay Sanghani",
  role: "Founder and CEO",
  line: "Better known as Happy Ajay. He still leads client work as a Lead Accelerator, and is building the ecosystem around it.",
  link: { label: "About Ajay", href: "/Happy-Ajay" },
};

export const aboutCta: CtaContent = {
  heading: "Tell us about your team",
  body: "What are they good at, and where are they stretched? A free Discovery Meet starts there.",
  primary: discoveryMeet,
};
