import type { StaticImageData } from "next/image";
import type { Faq, PageMeta, Step } from "./types";
import { david, lavanya } from "./specialists";

// Draft copy for the webinar pages. Ajay will refine it; change words here, not in the views.
// To add a webinar, add an entry to `webinars` and a line in app/sitemap.ts.

export interface Webinar {
  /** The address after /webinar/. Capitals matter for links; other spellings are redirected. */
  slug: string;
  meta: PageMeta;
  /** Notion "Type" of a registration, and the choice shown in the form. No commas: Notion rejects them. */
  name: string;
  title: string;
  sub: string;
  /** One line for the card on /webinar. */
  line: string;
  /** With the time zone, so it is the same moment everywhere. */
  start: string;
  end: string;
  dateLabel: string;
  presenter: { name: string; firstName: string; role: string; photo: StaticImageData; profile: string; bio: string };
  why: { heading: string; intro: string };
  learn: string[];
  forWhom: string[];
}

export const WEBINAR_TIME = "5 pm to 6 pm IST";

export const webinars: Webinar[] = [
  {
    slug: "innovation-with-David-Wed-20-Jan-2027",
    meta: {
      title: "Webinar: Innovation with Prof. David Wittenberg | 20 Jan 2027",
      description:
        "Join Prof. David Wittenberg online on Wednesday, 20 January 2027, 5 pm to 6 pm IST. A practical hour on innovation and Design Thinking, with live Q&A.",
      path: "/webinar/innovation-with-David-Wed-20-Jan-2027",
    },
    name: "Innovation with David",
    title: "Innovation with Prof. David Wittenberg",
    sub: "Good ideas are easy to find. Ideas that people use are harder. Spend an hour on how to get from one to the other, with the team you already have.",
    line: "How to turn insight into something people use, with Design Thinking as a repeatable process.",
    start: "2027-01-20T17:00:00+05:30",
    end: "2027-01-20T18:00:00+05:30",
    dateLabel: "Wednesday, 20 January 2027",
    presenter: {
      name: david.name,
      firstName: david.firstName,
      role: "Chief Innovation Officer, 10xGrowth",
      photo: david.photo,
      profile: david.meta.path,
      bio: "David has more than 50 years of experience in innovation, strategy and leadership, working closely with founders, CXOs and leadership teams. He uses Design Thinking as a structured way to get innovation done, and is the author of The Executive's Guide to Innovation.",
    },
    why: {
      heading: "Innovation can be a habit, not a lucky day",
      intro:
        "Many teams start with a brainstorm and end with a list nobody acts on. David starts somewhere else: with what people need. Insight comes before ideas, and the ideas that follow are easier to adopt.",
    },
    learn: [
      "Why innovation succeeds when insight comes before ideas",
      "How the five steps of Design Thinking fit together",
      "Where leaders can begin with AI, without a technical background",
      "A first step your own team can take after the session",
    ],
    forWhom: [
      "Founders and business owners planning what to offer next",
      "Leaders who want a repeatable way to innovate",
      "Product, strategy and HR teams",
      "Professors, students and incubators working on new ideas",
    ],
  },
  {
    slug: "branding-with-Lavanya-Thu-21-Jan-2027",
    meta: {
      title: "Webinar: Branding with Lavanya Pathak | 21 Jan 2027",
      description:
        "Join Lavanya Pathak online on Thursday, 21 January 2027, 5 pm to 6 pm IST. A practical hour on building a brand customers recognise, with live Q&A.",
      path: "/webinar/branding-with-Lavanya-Thu-21-Jan-2027",
    },
    name: "Branding with Lavanya",
    title: "Branding with Lavanya Pathak",
    sub: "Your logo, packaging, website and social posts all speak for you. Spend an hour on how to make them say the same thing.",
    line: "How to build one brand look that customers recognise, from the packaging to the website.",
    start: "2027-01-21T17:00:00+05:30",
    end: "2027-01-21T18:00:00+05:30",
    dateLabel: "Thursday, 21 January 2027",
    presenter: {
      name: lavanya.name,
      firstName: lavanya.firstName,
      role: "Lead Accelerator, Brand & Design, 10xGrowth",
      photo: lavanya.photo,
      profile: lavanya.meta.path,
      bio: "Lavanya is a multidisciplinary designer and strategist with more than 5 years of experience across branding, e-commerce and digital design, much of it with fashion, lifestyle and retail brands. Lavanya studied Textile Design at NIFT Bhopal and is the founder and creative director of Spaceora Production.",
    },
    why: {
      heading: "Does your brand look the same everywhere?",
      intro:
        "A growing business adds a brochure here, a new page there, and a festival post made in a hurry. Soon each one looks like a different company. Lavanya will show how to bring them back together.",
    },
    learn: [
      "What a brand identity includes beyond the logo",
      "How positioning shapes colours, words and packaging",
      "How to keep one look across your website, store and social media",
      "What to fix first when time and budget are short",
    ],
    forWhom: [
      "Founders and small business owners building a brand",
      "Marketing and social media teams",
      "D2C, fashion, lifestyle and retail businesses",
      "Designers and students who want to see how brand decisions are made",
    ],
  },
];

/** Registering for every upcoming webinar at once. */
export const ALL_WEBINARS = "Both webinars";

export const findWebinar = (slug: string) => webinars.find((w) => w.slug.toLowerCase() === slug.toLowerCase());
export const isUpcoming = (w: Webinar) => Date.now() < Date.parse(w.end);

export const webinarAgenda = (presenter: string): Step[] => [
  { tag: "5 mins", title: "Welcome", line: "By the 10xGrowth team and SaSarjan Group." },
  { tag: "20 mins", title: "Presentation", line: `By ${presenter}.` },
  { tag: "20 mins", title: "Q&A", line: "Your questions, answered live." },
  { tag: "15 mins", title: "Offers and close", line: "Sponsors, special offers, announcements and closure." },
];

export const webinarsMeta: PageMeta = {
  title: "Webinars on Innovation and Branding | 10xGrowth",
  description:
    "One-hour online sessions from 10xGrowth and SaSarjan Group. Innovation with Prof. David Wittenberg on 20 January 2027, Branding with Lavanya Pathak on 21 January.",
  path: "/webinar",
};

export const webinarsHero = {
  h1: ["One hour.", "One expert.", "Your questions."],
  sub: "Live online sessions from 10xGrowth and SaSarjan Group, for people who are building something and want practical help with the next step.",
};

export const webinarsWhy = {
  heading: "Why we are doing this",
  intro:
    "Most growing teams don't need more theory. They need an hour with someone who has done the work, and room to ask about their own situation.",
  items: [
    "To share what our experts use with clients, in plain words",
    "To answer real questions from founders and teams, live",
    "To help you take one useful step with the team and tools you have",
    "To bring founders, experts, partners and sponsors into one room",
  ],
};

export const webinarForm = {
  heading: "Save your place",
  body: "Tell us a little about you, and we'll email the joining link before the session. Your question helps the presenter prepare.",
  button: "Register",
};

export const webinarFaqs: Faq[] = [
  { q: "Where does it happen?", a: "Online. We'll send the joining link to the email you register with, before the session." },
  { q: "What time is it?", a: `${WEBINAR_TIME} (India Standard Time). That is 11:30 am to 12:30 pm UTC.` },
  { q: "Can I join both webinars?", a: "Yes. Choose “Both webinars” in the form and you only have to register once." },
  { q: "Can I ask about my own business?", a: "Please do. Add your question when you register, or ask it in the 20 minutes of live Q&A." },
];
