import type { StaticImageData } from "next/image";
import type { Faq, PageMeta, Step } from "./types";
import { david, lavanya } from "./specialists";

// Draft copy for the webinar pages. Ajay will refine it; change words here, not in the views.
// Each presenter has one page with several sessions, from simple to advanced. To announce a date,
// add `date` to the session. To add a presenter, add an entry to `webinars` and a line in app/sitemap.ts.
// Written for businesses that already have customers, revenue and a team, not for early startups.

export interface WebinarSession {
  /** Shown in the form and saved to Notion. */
  title: string;
  level: "Foundation" | "Applied" | "Advanced";
  line: string;
  learn: string[];
  /** Leave out until the date is fixed. Times carry the time zone, so they are the same moment everywhere. */
  date?: { start: string; end: string; label: string };
}

export interface Webinar {
  /** The address after /webinar/, without dates. Other capitals are redirected. */
  slug: string;
  meta: PageMeta;
  /** Notion "Type" of a registration. No commas: Notion rejects them. */
  name: string;
  title: string;
  sub: string;
  /** One line for the card on /webinar. */
  line: string;
  presenter: { name: string; firstName: string; role: string; photo: StaticImageData; profile: string; bio: string };
  why: { heading: string; intro: string };
  forWhom: string[];
  sessions: WebinarSession[];
}

export const WEBINAR_TIME = "5 pm to 6 pm IST";
export const DATE_TO_COME = "Date to be announced";

export const webinars: Webinar[] = [
  {
    slug: "innovation-with-David",
    meta: {
      title: "Innovation Webinars with Prof. David Wittenberg | 10xGrowth",
      description:
        "Three live online sessions for leaders of established businesses: innovation as a system, finding your next growth offer, and leading with AI. With live Q&A.",
      path: "/webinar/innovation-with-David",
    },
    name: "Innovation with David",
    title: "Innovation with Prof. David Wittenberg",
    sub: "Your business works. The next stage of growth needs something new, without putting today's revenue at risk. Three one-hour sessions on how to do that, from the basics to leading a whole organisation.",
    line: "Turn innovation from an occasional project into something your business does every quarter.",
    presenter: {
      name: david.name,
      firstName: david.firstName,
      role: "Chief Innovation Officer, 10xGrowth",
      photo: david.photo,
      profile: david.meta.path,
      bio: "David has more than 50 years of experience in innovation, strategy and leadership, working closely with founders, CXOs and leadership teams. He uses Design Thinking as a structured way to get innovation done, and is the author of The Executive's Guide to Innovation.",
    },
    why: {
      heading: "What got you here may not be enough for what's next",
      intro:
        "Established businesses rarely run out of ideas. They run out of time, attention and agreement. Daily operations win, and new work waits. David shows how leaders make room for it, and how to tell early which ideas deserve the money.",
    },
    forWhom: [
      "Founders and CEOs whose business has steady customers and revenue",
      "CXOs and business heads responsible for the next source of growth",
      "Leaders of product, strategy, people and operations",
      "Family businesses preparing for the next generation",
    ],
    sessions: [
      {
        title: "Innovation as a system, not an event",
        level: "Foundation",
        line: "Why good ideas stall inside a busy, successful business, and the five-step process that gets them moving.",
        learn: [
          "Where ideas get stuck between the meeting and the market",
          "Why insight has to come before ideas",
          "The five steps of Design Thinking, in business terms",
        ],
        date: { start: "2027-01-20T17:00:00+05:30", end: "2027-01-20T18:00:00+05:30", label: "Wednesday, 20 January 2027" },
      },
      {
        title: "Finding your next growth offer",
        level: "Applied",
        line: "How to use the customers you already have to find, test and price what you should sell next.",
        learn: [
          "Reading the needs your current customers don't put into words",
          "Testing a new offer before you commit a full budget",
          "Deciding what to continue, change or stop",
        ],
        date: { start: "2027-01-27T17:00:00+05:30", end: "2027-01-27T18:00:00+05:30", label: "Wednesday, 27 January 2027" },
      },
      {
        title: "Leading an AI-enabled organisation",
        level: "Advanced",
        line: "For leadership teams: where AI can change the economics of your business, and how to bring your people with you.",
        learn: [
          "Choosing AI opportunities by business value, not by novelty",
          "Building a culture where managers support new ways of working",
          "Governing a portfolio of bets alongside the core business",
        ],
        date: { start: "2027-02-03T17:00:00+05:30", end: "2027-02-03T18:00:00+05:30", label: "Wednesday, 3 February 2027" },
      },
    ],
  },
  {
    slug: "branding-with-Lavanya",
    meta: {
      title: "Branding Webinars with Lavanya Pathak | 10xGrowth",
      description:
        "Three live online sessions for growing businesses: check if your brand has kept up, build one brand system, and plan sub-brands and new markets. With live Q&A.",
      path: "/webinar/branding-with-Lavanya",
    },
    name: "Branding with Lavanya",
    title: "Branding with Lavanya Pathak",
    sub: "Your business has grown. Has your brand grown with it? Three one-hour sessions, from checking where your brand stands today to planning a family of brands.",
    line: "Bring your brand up to the size of your business, then make it ready for what comes next.",
    presenter: {
      name: lavanya.name,
      firstName: lavanya.firstName,
      role: "Lead Accelerator, Brand & Design, 10xGrowth",
      photo: lavanya.photo,
      profile: lavanya.meta.path,
      bio: "Lavanya is a multidisciplinary designer and strategist with more than 5 years of experience across branding, e-commerce and digital design, much of it with fashion, lifestyle and retail brands. Lavanya studied Textile Design at NIFT Bhopal and is the founder and creative director of Spaceora Production.",
    },
    why: {
      heading: "Growth can leave your brand behind",
      intro:
        "A new product line here, another sales channel there, an agency for each. After a few years, customers meet several versions of the same company. Lavanya shows how to bring them together without losing what people already recognise.",
    },
    forWhom: [
      "Founders and CEOs whose business has outgrown its first brand",
      "Marketing and brand heads working with several teams or agencies",
      "Consumer, fashion, lifestyle and retail businesses adding products or channels",
      "B2B companies that want to look as established as they are",
    ],
    sessions: [
      {
        title: "Has your brand kept up with your business?",
        level: "Foundation",
        line: "A practical way to review your brand as customers see it today, and decide what to keep, fix or retire.",
        learn: [
          "What a brand identity includes beyond the logo",
          "How to review your brand across every place customers meet it",
          "What to fix first, and what not to touch",
        ],
        date: { start: "2027-01-21T17:00:00+05:30", end: "2027-01-21T18:00:00+05:30", label: "Thursday, 21 January 2027" },
      },
      {
        title: "One brand across every channel",
        level: "Applied",
        line: "How to build a brand system that your team, agencies and vendors can all follow, from packaging to website.",
        learn: [
          "Turning positioning into rules for design, words and photography",
          "Keeping packaging, store, website and campaigns in step",
          "Guidelines that people use, and who should own them",
        ],
        date: { start: "2027-01-28T17:00:00+05:30", end: "2027-01-28T18:00:00+05:30", label: "Thursday, 28 January 2027" },
      },
      {
        title: "Sub-brands, new categories and new markets",
        level: "Advanced",
        line: "For businesses adding product lines or customer groups: when to stretch your brand, and when to start another.",
        learn: [
          "One brand, sub-brands or separate brands: how to choose",
          "Moving into a premium range without confusing loyal customers",
          "Planning a rebrand or launch around the business calendar",
        ],
        date: { start: "2027-02-04T17:00:00+05:30", end: "2027-02-04T18:00:00+05:30", label: "Thursday, 4 February 2027" },
      },
    ],
  },
];

/** Notion "Type" when someone picks sessions from more than one presenter. */
export const SEVERAL_WEBINARS = "David and Lavanya";

export const findWebinar = (slug: string) => webinars.find((w) => w.slug.toLowerCase() === slug.toLowerCase());
/** Sessions without a date yet are still to come. */
export const isUpcoming = ({ date }: WebinarSession) => !date || Date.now() < Date.parse(date.end);
export const sessionWhen = ({ date }: WebinarSession) => (date ? `${date.label}, ${WEBINAR_TIME}` : DATE_TO_COME);

export const webinarAgenda = (presenter: string): Step[] => [
  { tag: "5 mins", title: "Welcome", line: "By the 10xGrowth team and SaSarjan Group." },
  { tag: "20 mins", title: "Presentation", line: `By ${presenter}.` },
  { tag: "20 mins", title: "Q&A", line: "Your questions, answered live." },
  { tag: "15 mins", title: "Offers and close", line: "Sponsors, special offers, announcements and closure." },
];

export const webinarsMeta: PageMeta = {
  title: "Webinars for Growing Businesses | 10xGrowth",
  description:
    "Live one-hour sessions for leaders of established businesses, from 10xGrowth and SaSarjan Group. Innovation with Prof. David Wittenberg, branding with Lavanya Pathak.",
  path: "/webinar",
};

export const webinarsHero = {
  h1: ["One hour.", "One expert.", "Your questions."],
  sub: "Live online sessions from 10xGrowth and SaSarjan Group, for leaders whose business already has customers, revenue and a team, and who are planning the next stage.",
};

export const webinarsWhy = {
  heading: "Why we are doing this",
  intro:
    "A business with traction has different questions from a new one. What worked at the last size starts to strain, and general advice stops helping. We want to give leaders an hour with someone who has done the work.",
  items: [
    "To share what our experts use with clients, in plain words",
    "To talk about growing what already works, rather than starting from zero",
    "To answer real questions from founders and leadership teams, live",
    "To bring business leaders, experts, partners and sponsors into one room",
  ],
};

export const webinarForm = {
  heading: "Save your place",
  body: "Choose one session or several. Your answers about your business and your goals help the presenter prepare for the people in the room.",
  button: "Register",
};

export const webinarFaqs: Faq[] = [
  { q: "Who are these for?", a: "Founders, CXOs and senior managers of businesses that already have customers and a team. The sessions skip the startup basics." },
  { q: "Do I need to attend all three sessions?", a: "No. They go from foundation to advanced, a week apart, and each one stands on its own. Start with the one that fits." },
  { q: "When and where do they happen?", a: `Online, once a week from 20 January to 4 February 2027: David on Wednesdays and Lavanya on Thursdays, ${WEBINAR_TIME}. We'll email the joining link before the session.` },
  { q: "Why do you ask about revenue and team size?", a: "So that the examples fit the people attending. You can choose “Prefer not to say” for revenue." },
  { q: "Can I ask about my own business?", a: "Please do. Add your question when you register, or ask it in the 20 minutes of live Q&A." },
];
