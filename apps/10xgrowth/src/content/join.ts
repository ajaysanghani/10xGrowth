import type { Faq, PageMeta, Step } from "./types";

export const joinMeta: PageMeta = {
  title: "Join the 10xGrowth Ecosystem: Lead, Specialise, Partner",
  description:
    "Join 10xGrowth as a Lead Accelerator, specialist, solution provider, partner or collaborator, and work beside growing teams in India and elsewhere.",
  path: "/join",
};

export const joinHero = {
  h1: "Do what you're good at, with teams that need it",
  sub: "Companies come to 10xGrowth with a gap in their team. If you or your company can fill one, there's a place for you here.",
  button: "Tell us what you do",
};

export interface JoinRole {
  slug: "lead-accelerator" | "specialist" | "solution-provider" | "partner" | "collaborator";
  name: string;
  /** One line for the home page and the menu of roles. */
  short: string;
  /** Who should pick this one. */
  thisIsYou: string;
  youDo: string;
  weBring: string;
  /** Prompt in the form, once the role is chosen. */
  question: string;
}

export const joinRoles: JoinRole[] = [
  {
    slug: "lead-accelerator",
    name: "Lead Accelerator",
    short: "You lead the work with a client's team, from the first meet to the last report.",
    thisIsYou: "You've run a business, a function or client work, and people trust you to own a result.",
    youDo: "Run Discovery Meets and Growth Sprints, choose the right specialists and answer for the outcome.",
    weBring: "The specialists, studios, systems and AI agents behind you, and a shared memory for every client.",
    question: "What have you led, and which kind of organisation do you know best?",
  },
  {
    slug: "specialist",
    name: "Specialist",
    short: "You do one thing really well: design, Zoho, ads, AI, finance, writing or something else.",
    thisIsYou: "People call you for one craft, and you have work you can show.",
    youDo: "Join a project when your skill is needed, do your part with the client's own people, then hand it over.",
    weBring: "Scoped work, and a Lead Accelerator who looks after the client and the plan.",
    question: "What is your craft, and which piece of work are you proud of?",
  },
  {
    slug: "solution-provider",
    name: "Solution provider",
    short: "You have a product or platform our clients could use, like Zoho or Yotta.",
    thisIsYou: "You make software, cloud, AI or hardware that solves a real problem for a growing organisation.",
    youDo: "Train our people on it, support the rollout and keep us honest about what it can and can't do.",
    weBring: "Clients who need it, and specialists to set it up and get teams using it.",
    question: "What does your product do, and who gets the most from it?",
  },
  {
    slug: "partner",
    name: "Partner",
    short: "You already work with organisations that need more than you offer today.",
    thisIsYou: "You're an agency, a consulting or accounting firm, an incubator, a college or an industry body.",
    youDo: "Bring us in beside you, or introduce us, when a client or member needs something outside your field.",
    weBring: "A studio, systems and experts you can offer without building them yourself.",
    question: "Who do you work with, and what do they ask you for that you can't do yet?",
  },
  {
    slug: "collaborator",
    name: "Collaborator",
    short: "You want to build, teach, research, invest or start something with us.",
    thisIsYou: "You're an investor, educator, researcher, student team or community with an idea in mind.",
    youDo: "Bring the idea and the people around it, and try a small version with us first.",
    weBring: "A sounding board, the studios, and introductions across our network.",
    question: "What would you like to do together?",
  },
];

export const joinSteps: { heading: string; items: Step[] } = {
  heading: "How joining works",
  items: [
    { title: "Tell us what you do", line: "Use the form below. A few lines and a link to your work are enough." },
    { title: "We talk", line: "A short call to see where you'd fit, and what you want from it." },
    { title: "Try one piece of work", line: "We agree the scope and the terms first, then start with one project." },
  ],
};

export const joinFaqs: Faq[] = [
  {
    q: "Do I have to be in India?",
    a: "No. Most of our work is in India today, and we want to work with teams in other countries too. Tell us your city, so we know your time zone.",
  },
  {
    q: "Is this a full-time job?",
    a: "Usually not. People join for a sprint, a quarter or longer, often beside work they already do.",
  },
  {
    q: "Can a company join, or only individuals?",
    a: "Both. Specialists are often individuals. Solution providers and partners are usually companies or institutions.",
  },
  {
    q: "What if I don't fit any of the five?",
    a: "Choose Collaborator and tell us in your own words. We'll work out the rest when we talk.",
  },
];

export const joinForm = {
  heading: "Tell us what you do",
  intro: "It goes straight to our team.",
  button: "Join the ecosystem",
};
