import {
  BookOpenCheck, Camera, ChartPie, Heart, Instagram, LayoutGrid, Megaphone, MessagesSquare,
  MousePointerClick, Repeat, Search, Send, SlidersHorizontal, Star, Target, TrendingUp, Users, Workflow,
} from "lucide-react";
import type { StaticImageData } from "next/image";
import zohoBadge from "@/assets/zoho1.png";
import type { PatternName } from "@/lib/kolam";
import type { FitPair, IconCard, LinkItem, PageMeta, Step, Strand } from "./types";

export interface ServicePage {
  slug: string;
  name: string;
  meta: PageMeta;
  /** The addition this service belongs to. */
  strand: Strand;
  crumbs: LinkItem[];
  pattern: PatternName;
  h1: string;
  sub: string;
  fit: { heading: string; pairs: FitPair[] };
  features?: { heading: string; intro?: string; items: IconCard[] };
  /** Longer entries, each with what is done and what comes out of it. */
  areas?: { heading: string; items: { title: string; when: string; points: string[]; outcome: string }[] };
  reasons?: { heading: string; items: { title: string; line: string }[] };
  steps?: { heading: string; items: Step[] };
  badge?: { image: StaticImageData; alt: string };
  /** Name of the team member who leads it, from `team` in shared.ts. */
  person: string;
  links: LinkItem[];
  cta: { heading: string; body: string };
}

const systems = [{ label: "Systems", href: "/systems" }];
const studio = (name: string, slug: string) => [
  { label: "Studio on Demand", href: "/studio" },
  { label: name, href: `/studio/${slug}` },
];

export const servicePages: ServicePage[] = [
  {
    slug: "zoho-business-operating-system",
    name: "Zoho Business Operating System",
    meta: {
      title: "Zoho Business Operating System: CRM and Operations | 10xGrowth",
      description:
        "Run sales, accounts, support and HR on connected Zoho apps. 10xGrowth, a Zoho Authorized Partner, sets them up around your team and trains people to use them.",
      path: "/services/zoho-business-operating-system",
    },
    strand: "systems",
    crumbs: systems,
    pattern: "courtyard",
    h1: "One set of apps for the whole business",
    sub: "10xGrowth is a Zoho Authorized Partner. We set up the Zoho apps you need, connect them to the tools you keep, and train your team to run them.",
    fit: {
      heading: "Your process first, then the software",
      pairs: [
        { bring: "How sales, accounts and support work today", add: "The right Zoho apps, set up to match" },
        { bring: "Your spreadsheets and old records", add: "Clean data, in one place" },
        { bring: "Someone on the team who likes systems", add: "Training, so they can run it after we step back" },
      ],
    },
    features: {
      heading: "What we do",
      items: [
        { title: "Setup and implementation", icon: LayoutGrid, line: "We handle the technical details and fit the setup to how you work." },
        { title: "Training and support", icon: BookOpenCheck, line: "Your team learns to use Zoho well, and has someone to ask afterwards." },
        { title: "Custom apps", icon: Workflow, line: "Zoho apps shaped to the workflows that are particular to your business." },
        { title: "Advice", icon: SlidersHorizontal, line: "Which apps to use, which to skip, and where the money is best spent." },
      ],
    },
    reasons: {
      heading: "Why Zoho suits a growing team",
      items: [
        { title: "It covers most departments", line: "Customer relationships, finance, HR and marketing each have a Zoho app, and the apps share data." },
        { title: "People get used to it quickly", line: "The apps look and behave alike, so the second one is easier to learn than the first." },
        { title: "You pay for what you need", line: "Start with one or two apps and add more as you grow, or take Zoho One and get the full set." },
      ],
    },
    badge: { image: zohoBadge, alt: "Zoho Authorized Partner" },
    person: "Santosh Pawaskar",
    links: [
      { label: "How we work with Zoho", href: "/partner/zoho" },
      { label: "Case study: AIC Anushakti", href: "/case-studies/aic-anushakti" },
    ],
    cta: {
      heading: "How many places does one customer live in?",
      body: "Show us in a free Discovery Meet. We'll sketch the Zoho setup that would bring them together.",
    },
  },
  {
    slug: "whatsapp-growth-engine",
    name: "WhatsApp Growth Engine",
    meta: {
      title: "WhatsApp Growth Engine: Campaigns and Follow-ups | 10xGrowth",
      description:
        "Campaigns, replies and follow-ups on the official WhatsApp Business API, connected to your CRM, so your own team can look after more customers.",
      path: "/services/whatsapp-growth-engine",
    },
    strand: "systems",
    crumbs: systems,
    pattern: "braid",
    h1: "WhatsApp that replies, follows up and sells",
    sub: "Your customers are already there. We set up the campaigns, replies and follow-ups, so your team can look after more of them without living on the phone.",
    fit: {
      heading: "Your voice, our plumbing",
      pairs: [
        { bring: "Customers who've agreed to hear from you", add: "The official WhatsApp Business API, set up and approved" },
        { bring: "People who know how to talk to them", add: "One shared inbox, with bots for the simple questions" },
      ],
    },
    features: {
      heading: "What runs on it",
      items: [
        { title: "Broadcasts", icon: Megaphone, line: "Offers, reminders and updates, each with its results." },
        { title: "Follow-ups", icon: Send, line: "Messages that go out after an enquiry, an abandoned cart or an order." },
        { title: "Customer support", icon: MessagesSquare, line: "Quick answers at any hour, then a clear handover to a person." },
        { title: "Your CRM", icon: Workflow, line: "Every chat linked to the customer's record, so nobody asks twice." },
      ],
    },
    person: "Karan Grover",
    links: [
      { label: "How we set it up with AiSensy", href: "/partner/aisensy" },
      { label: "How Karan works on Zoho and WhatsApp", href: "/Karan-Zoho-Whatsapp" },
    ],
    cta: {
      heading: "What should happen after a customer says hello?",
      body: "Tell us in a free Discovery Meet. We'll map the messages, and what your people should still answer themselves.",
    },
  },
  {
    slug: "performance-marketing",
    name: "Performance marketing",
    meta: {
      title: "Performance Marketing and Lead Generation | 10xGrowth",
      description:
        "Paid ads, search, content and conversion, planned with your sales team and judged by the customers they bring in. Includes a free audit of your ad account.",
      path: "/services/performance-marketing",
    },
    strand: "studio",
    crumbs: studio("Revenue Studio", "revenue"),
    pattern: "windmill",
    h1: "Marketing you can trace back to revenue",
    sub: "Likes and impressions don't pay salaries. We plan ads, search and content together, and judge them by the customers they bring in.",
    fit: {
      heading: "It works when both sides do their part",
      pairs: [
        { bring: "Your offer, your margins and what you've tried", add: "A plan for where the next rupee should go" },
        { bring: "The people who answer the enquiries", add: "Campaigns they can keep up with, tracked to the sale" },
      ],
    },
    features: {
      heading: "What we can run for you",
      items: [
        { title: "Paid social", icon: TrendingUp, line: "Campaigns on Meta and LinkedIn, aimed at the customers you want." },
        { title: "Google Ads", icon: MousePointerClick, line: "Show up when someone is already searching for what you sell." },
        { title: "SEO and content", icon: Search, line: "Pages and articles that keep bringing people in over time." },
        { title: "Conversion", icon: Target, line: "Turn more of the visitors you already have into customers." },
        { title: "Analytics", icon: ChartPie, line: "What a customer costs (CAC), what ads return (ROAS) and what a customer is worth (LTV)." },
        { title: "Retention", icon: Repeat, line: "Email and remarketing that bring customers back." },
      ],
    },
    steps: {
      heading: "How a campaign grows",
      items: [
        { title: "Audit and set up", line: "We look at your ad account, your tracking and your past results." },
        { title: "Test and launch", line: "Small budgets on several ideas, to see which ones bring customers." },
        { title: "Scale what works", line: "More money goes behind the few that do." },
        { title: "Improve", line: "Cut the waste, refresh the ads and go round again." },
      ],
    },
    person: "Parth Shah",
    links: [
      { label: "Revenue Studio", href: "/studio/revenue" },
      { label: "WhatsApp Growth Engine", href: "/services/whatsapp-growth-engine" },
    ],
    cta: {
      heading: "Which of your ads bring in customers?",
      body: "We'll audit your current ad account for free and show you where money is being wasted.",
    },
  },
  {
    slug: "instagram-brand-story",
    name: "Instagram Brand Story",
    meta: {
      title: "Instagram Brand Story and Content Strategy | 10xGrowth",
      description:
        "Personal branding, content, community and strategy on Instagram for founders and brands, led by Spandana Reddy and made from your own story.",
      path: "/services/instagram-brand-story",
    },
    strand: "studio",
    crumbs: studio("Story Studio", "story"),
    pattern: "crown",
    h1: "An Instagram story that sounds like you",
    sub: "Spandana Reddy helps founders and personal brands tell better stories on Instagram. We can manage the account for you, or build a content strategy your team runs.",
    fit: {
      heading: "The story is yours already",
      pairs: [
        { bring: "Your people, your work and your opinions", add: "Reels, posts and stories that show them well" },
        { bring: "The way you speak to customers", add: "A voice and a look people recognise as yours" },
      ],
    },
    features: {
      heading: "What we can take on",
      items: [
        { title: "Personal branding", icon: Heart, line: "A voice and visual identity that people connect with." },
        { title: "Content creation", icon: Camera, line: "Reels, posts and stories made to hold attention." },
        { title: "Community", icon: Users, line: "Regular replies and conversations that turn followers into a loyal audience." },
        { title: "Strategy", icon: TrendingUp, line: "A roadmap towards the audience you want, based on what your numbers say." },
        { title: "Account audits", icon: Star, line: "A close look at your profile, with a list of what to change." },
        { title: "Ad campaigns", icon: Instagram, line: "Instagram advertising to reach new customers." },
      ],
    },
    person: "Spandana Reddy",
    links: [{ label: "Story Studio", href: "/studio/story" }],
    cta: {
      heading: "What would you like to be known for?",
      body: "Tell us who you want to reach on Instagram, and we'll plan the story from there.",
    },
  },
  {
    slug: "growth-operating-system",
    name: "Growth Operating System",
    meta: {
      title: "Growth Operating System for Growing Businesses | 10xGrowth",
      description:
        "A thinking partner for founders and CXOs. Five areas of work that turn ambition into steady growth, and build the leaders inside your team to carry it.",
      path: "/services/growth-operating-system",
    },
    strand: "studio",
    crumbs: studio("Vision Studio", "vision"),
    pattern: "lattice",
    h1: "A steadier way to run a growing business",
    sub: "A thinking partner for founders and CXOs, so the business grows calmly and consistently, with leaders who can carry it forward.",
    fit: {
      heading: "Growth that lives inside your team",
      pairs: [
        { bring: "Your leaders and their judgement", add: "Someone to think with, and the discipline to follow through" },
        { bring: "The pile of decisions and projects", add: "A clear order for them, and hands to help clear it" },
        { bring: "The ambition", add: "Leadership capacity, so growth doesn't rest on a few people" },
      ],
    },
    areas: {
      heading: "Five areas we work on together",
      items: [
        {
          title: "Today's challenges",
          when: "When operations, cash flow, people or alignment are under strain.",
          points: ["Find root causes", "Put first what moves the needle", "Steady the performance"],
          outcome: "Order, focus and momentum.",
        },
        {
          title: "Failures you can see coming",
          when: "Smart leaders plan for breakdowns before they happen.",
          points: ["Spot future stress points", "Design buffers and options", "Turn possible failures into learning"],
          outcome: "Fewer surprises and faster recovery.",
        },
        {
          title: "The backlog",
          when: "Many organisations have plenty of ideas, and are stuck on what's unresolved.",
          points: ["Strategic indecision", "Process bottlenecks", "Product, tech and hiring backlogs"],
          outcome: "Energy is released and execution speeds up.",
        },
        {
          title: "New ideas",
          when: "Innovation works best as a rhythm.",
          points: ["Structured exploration of new models", "Validation before heavy investment", "Integration with the core business"],
          outcome: "Innovation that is practical, timely and can scale.",
        },
        {
          title: "New places",
          when: "Expansion fails when it's rushed, or cut off from the core.",
          points: ["Enter new markets thoughtfully", "Integrate forward and backward", "Build partner ecosystems"],
          outcome: "Expansion that strengthens the core.",
        },
      ],
    },
    person: "Ajay Sanghani",
    links: [
      { label: "Vision Studio", href: "/studio/vision" },
      { label: "How Ajay builds growth systems", href: "/Ajay-Sanghani-Growth-Systems" },
    ],
    cta: {
      heading: "Ready to grow without the chaos?",
      body: "Tell us which of the five areas feels most urgent. We reply within 24 hours.",
    },
  },
];
