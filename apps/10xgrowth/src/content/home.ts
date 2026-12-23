import { Building2, HeartHandshake, Rocket, Sprout } from "lucide-react";
import type { Audience, CtaContent, HeroContent, PageMeta, Step } from "./types";
import { CONTACT_EMAIL, JOIN_US_HREF, WHATSAPP_HREF, discoveryMeet } from "./shared";

export const homeMeta: PageMeta = {
  title: "10xGrowth Studio: Your Growth Team, One Lead Accelerator",
  description:
    "One Lead Accelerator, four studios and 25 experts. Trusted by 50 clients. Start with a free Discovery Meet.",
  path: "",
};

export const homeHero: HeroContent = {
  eyebrow: "10xGrowth Studio",
  h1: "Your growth team, led by one Lead Accelerator.",
  sub: "Vision, product, story and revenue, run as one studio. One accountable lead brings the right experts and AI tools, and keeps a shared memory of every decision.",
  cta: { ...discoveryMeet, href: "#contact" },
  link: { label: "See how the Studio works →", href: "/studio" },
};

export const homeAudiences = {
  heading: "Built for organisations that want to grow on purpose",
  items: [
    { title: "Startups", line: "Find the offer, the story and the first revenue engine.", icon: Rocket },
    { title: "SMEs", line: "Turn a working business into a growing one, without adding headcount.", icon: Building2 },
    { title: "Non-profits", line: "Sharpen the mission story, the programmes and the funding pipeline.", icon: HeartHandshake },
    { title: "Incubators", line: "Give your whole cohort a growth studio, through one partner.", icon: Sprout },
  ] satisfies Audience[],
  footerLink: { prefix: "Investor or expert?", label: "Join us →", href: JOIN_US_HREF },
};

export const homeStudios = {
  heading: "Four studios. One growth plan.",
  engineLine: "Behind them runs one engine:",
  engineItems: ["memory", "research", "data", "process", "project management", "HR", "operations", "finance", "AI"],
  link: { label: "Explore the Studio →", href: "/studio" },
};

export const homeSteps = {
  heading: "Start small. Grow from there.",
  items: [
    {
      title: "Discovery Meet",
      tag: "Free",
      line: "One or more conversations to understand where you are and where you want to go.",
    },
    {
      title: "Growth Sprint",
      tag: "2 hours, paid",
      line: "A focused working session with your Lead Accelerator. You leave with priorities and a plan.",
    },
    {
      title: "Quarterly Project",
      tag: "3 months minimum",
      line: "Your studio team builds, ships and measures, then you renew quarter by quarter.",
    },
  ] satisfies Step[],
  priceLine: "Priced by the value we agree to deliver and the time it takes. No rate card.",
};

export const homeStoriesHeading = "Proof, not promises";
export const homeTeamHeading = "Lead Accelerators and specialists";

export const homeCta: CtaContent & { newsletterLine: string; email: string } = {
  heading: "Let's grow together.",
  body: "Tell us where you want to be a year from now. We'll start with a free Discovery Meet.",
  primary: discoveryMeet,
  secondary: { label: "Chat on WhatsApp", href: WHATSAPP_HREF },
  newsletterLine: "Monthly notes on growth, from the Studio.",
  email: CONTACT_EMAIL,
};
