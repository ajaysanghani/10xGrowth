import { FileText, Headphones, NotebookText, PhoneCall, Search, TrendingUp } from "lucide-react";
import type { CtaContent, Faq, FitPair, IconCard, PageMeta, Step } from "./types";
import { discoveryMeet } from "./shared";

export const agentsMeta: PageMeta = {
  title: "AI Agents for the Work Your Team Repeats | 10xGrowth",
  description:
    "10xGrowth builds AI agents into the tools your team already uses, for follow-ups, reports, calls and document work, with one of your people in charge.",
  path: "/ai-agents",
};

export const agentsHero = {
  h1: "AI agents for the work your team repeats",
  sub: "An agent is software that can read, make small decisions and act inside your tools. We build one around a task your team does every day, and one of your people stays in charge of it.",
};

/** A made-up evening, to show how an agent and a person share one enquiry. Always labelled as an example. */
export const agentExample = {
  heading: "One enquiry, after hours",
  intro: "An example, to show who does what.",
  person: "Priya, sales",
  steps: [
    { when: "9:40 pm", who: "agent", what: "Enquiry on WhatsApp: 200 steel bottles with a logo" },
    { when: "9:41 pm", who: "agent", what: "Finds the customer in the CRM and their last order" },
    { when: "9:41 pm", who: "agent", what: "Drafts a reply and a quote" },
    { when: "9:05 am", who: "person", what: "Changes the delivery date and approves it" },
    { when: "9:05 am", who: "agent", what: "Sends it and sets a follow-up for Thursday" },
  ] as { when: string; who: "agent" | "person"; what: string }[],
};

export const agentTasks: { heading: string; items: IconCard[] } = {
  heading: "Tasks worth handing over first",
  items: [
    { title: "Follow-ups", icon: TrendingUp, line: "Logs every enquiry, reminds the right person and drafts the next message." },
    { title: "Customer questions", icon: Headphones, line: "Answers the common ones from your own documents and passes the rest to a person." },
    { title: "Forms and invoices", icon: FileText, line: "Reads documents, fills in your system and marks anything that doesn't match." },
    { title: "Calls", icon: PhoneCall, line: "Makes routine calls, keeps the transcript and lists who needs a call back." },
    { title: "Meeting notes and reports", icon: NotebookText, line: "Turns meetings, emails and numbers into a summary people will read." },
    { title: "Finding things", icon: Search, line: "Searches policies, manuals and old projects in plain language." },
  ],
};

export const agentsFit: { heading: string; pairs: FitPair[] } = {
  heading: "Your people teach it. We build it.",
  pairs: [
    { bring: "The person who does the task today", add: "An engineer who sits with them and writes down every step" },
    { bring: "Real examples, including the messy ones", add: "An agent tested on them before it touches live work" },
    { bring: "The final say on what goes out", add: "Approvals and a log your team can read" },
  ],
};

export const agentSteps: { heading: string; items: Step[] } = {
  heading: "How we build one with your team",
  items: [
    { title: "Pick one task", line: "Something your team does every day, with a clear start and finish." },
    { title: "Test it side by side", line: "The agent does the work next to your person, and we compare the results." },
    { title: "Go live with approvals", line: "It drafts, a person approves. You decide if and when it can act on its own." },
    { title: "Hand it over", line: "Your team gets the instructions, the logs and someone to call." },
  ],
};

export const agentPlaces = {
  heading: "Where it runs is your choice",
  items: [
    { title: "In the tools you use", line: "Zoho, WhatsApp, email and your own apps.", link: { label: "See the systems", href: "/systems" } },
    { title: "On cloud in India", line: "GPUs and hosting with our partner Yotta.", link: { label: "About Yotta", href: "/partner/yotta" } },
    { title: "On your own premises", line: "Element 31's sealed AI appliance, for data that can't leave the building.", link: { label: "About Element 31", href: "/e31-czar-secure-ai-appliance" } },
  ],
};

export const agentBuilds = {
  heading: "What Arnab has built",
  intro: "Arnab Som is our AI Forward Deployed Engineer, and works with the people who will use the agent, from the first conversation to support after launch.",
  link: { label: "See Arnab's profile", href: "/Arnab-Som" },
};

export const agentFaqs: Faq[] = [
  {
    q: "Will an agent replace people on our team?",
    a: "That isn't why we build them. The agent takes the repeat steps, so the person has more time for customers and for decisions. We design it with whoever does the job today.",
  },
  {
    q: "What if it gets something wrong?",
    a: "Sometimes it will. That's why a person approves its work at the start, and why it keeps a log. You loosen the approvals only when you're happy with the results.",
  },
  {
    q: "Does our data leave our systems?",
    a: "It depends on where the agent runs. We go through the options with you before we build: your current tools, cloud hosted in India, or an appliance on your own premises.",
  },
  {
    q: "What does it cost?",
    a: "There are two parts, the build and the monthly running cost of the AI model and tools. We estimate both with you, and you'll know the price before any paid work starts.",
  },
];

export const agentsCta: CtaContent = {
  heading: "Which task would you hand over first?",
  body: "Bring it to a free Discovery Meet. We'll tell you whether an agent suits it, or whether something simpler will do.",
  primary: discoveryMeet,
};
