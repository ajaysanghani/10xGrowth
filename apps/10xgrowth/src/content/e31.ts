import { BookOpenCheck, FileSearch, Headphones, Landmark, ScrollText, ShieldCheck } from "lucide-react";
import type { Faq, FitPair, IconCard, Step } from "./types";
import { SITE_URL } from "./shared";

// Product facts and the case study come from Element 31. Check with them before changing a number.

export const E31_URL = `${SITE_URL}/e31-czar-secure-ai-appliance`;
export const E31_APPLIANCE_IMAGE = "/e31/e31-czar-sovereign-ai-appliance.jpg";
export const E31_LOGO = "/e31/e31-element-31-logo.svg";

export const KARAN_WHATSAPP_DISPLAY = "+91 79884 83308";
export const KARAN_WHATSAPP_HREF = `https://wa.me/917988483308?text=${encodeURIComponent(
  "Hi Karan, I came across the Element 31 page on 10xGrowth and would love to learn more about running AI on our own premises.",
)}`;

export const e31Hero = {
  h1: ["Your AI, kept close.", "Your bills, kept small."],
  sub: "Element 31 builds Czar, a sealed AI appliance and the software to run it. Your models and data stay inside your own walls, and your AI costs stop climbing with every prompt.",
  role: "10xGrowth helps banks, insurers and large enterprises in India find out whether it's right for them.",
  imageAlt: "Czar by Element 31: a sealed, secure AI appliance with DC in, 5GbE, four 25GbE SFP28 ports and a service panel",
  caption: "Czar, Rev A. Assembled in the USA.",
};

export const e31Worries = {
  heading: "Almost every leader we talk to has the same two worries about AI",
  items: [
    {
      title: "Where does our data actually go?",
      line: "Every prompt sent to a cloud AI service is processed on someone else's servers. For a bank or an insurer, that's a hard conversation with risk, compliance and audit, and often the reason AI pilots never leave the pilot stage.",
    },
    {
      title: "Why does the bill keep growing?",
      line: "Usage-based pricing means the more your teams enjoy using AI, the more you pay. There's rarely a ceiling, and every new use case quietly adds to the meter.",
    },
  ],
  answer: "Czar answers both. AI runs on hardware you own, inside your security perimeter, at a cost you can plan for.",
};

export const e31Fit: { heading: string; pairs: FitPair[] } = {
  heading: "Your teams keep working the way they do",
  pairs: [
    { bring: "The documents and questions they handle daily", add: "AI that reads and answers on your own network" },
    { bring: "Your risk, compliance and audit people", add: "Logs and integrity evidence they can check" },
    { bring: "The systems you've already secured", add: "An appliance that connects only to those" },
  ],
};

export const e31Story = {
  heading: "A listed financial services firm cut its AI bill by 82.4%",
  intro: "It also brought every prompt back in-house.",
  stats: [
    { value: "82.4%", label: "lower monthly AI spend" },
    { value: "$444,960", label: "projected saving each year" },
    { value: "100%", label: "of data kept on their own premises" },
  ],
  barsHeading: "Monthly AI spend",
  bars: [
    { label: "Before, on metered cloud AI", value: "$45,000", width: 100 },
    { label: "After, on their own Element 31 appliance", value: "$7,920", width: 17.6 },
  ],
  parts: [
    {
      title: "Where they started",
      line: "Cloud AI had become popular across teams, and the bill had grown to between $40,000 and $50,000 a month with no ceiling in sight. Every prompt was being processed on third-party servers, which worried risk, compliance and audit.",
    },
    {
      title: "What changed",
      line: "Element 31 placed a sealed, air-gap capable appliance inside their own environment. AI now runs on hardware they own, and teams kept working exactly as before, with no new habits to learn.",
    },
    {
      title: "What it means",
      line: "A fixed, predictable cost instead of a meter. A full log of AI usage, kept on their side. And integrity evidence they can hand to auditors and examiners whenever they're asked.",
    },
  ],
  quote: "The appliance made AI cheaper. Substrate made it defensible.",
  quoteBy: "From the Element 31 case study",
  note: "Client name withheld under a mutual confidentiality agreement. Savings are modelled on the client's reported monthly baseline of $40,000 to $50,000 (midpoint $45,000) and the 82.4% reduction achieved after deployment.",
};

export const e31Estimate = {
  heading: "What could it mean for you?",
  body: "Type in roughly what you spend on cloud AI each month. It's only a rough sketch, and often a useful place to start a conversation with your CFO.",
  privacy: "Nothing you type here is saved or sent anywhere unless you choose to share it with Karan.",
};

export const e31Uses: { heading: string; intro: string; items: IconCard[] } = {
  heading: "For banks, insurers and lenders, and the people who audit them",
  intro: "Financial institutions hold some of the most sensitive data there is. Czar lets your teams use AI on it every day, without that data ever leaving your building.",
  items: [
    { icon: Landmark, title: "Credit and underwriting", line: "Summarise financials and draft credit notes from your own documents." },
    { icon: FileSearch, title: "KYC and AML review", line: "Read and cross-check customer documents without them leaving your network." },
    { icon: ScrollText, title: "Policies and circulars", line: "Ask questions of internal policies and regulatory circulars, with citations." },
    { icon: ShieldCheck, title: "Claims and operations", line: "Triage claims, pull out key details and draft first responses." },
    { icon: Headphones, title: "Customer service", line: "Help agents answer faster, using your product and process documents." },
    { icon: BookOpenCheck, title: "Internal knowledge", line: "A private assistant for every team, across every department." },
  ],
};

export const e31Elsewhere = {
  heading: "Not in financial services?",
  line: "The same appliance serves any large enterprise with sensitive data or a growing AI bill: healthcare, legal, manufacturing, government, critical infrastructure and conglomerates.",
};

export const e31Risk = {
  heading: "What your risk team will ask",
  intro:
    "Keeping AI and data on your own premises can make conversations about RBI and SEBI data-localisation expectations, IRDAI guidelines and the DPDP Act more straightforward. Your compliance team still has the final word.",
  items: [
    { q: "Where does the data live?", a: "On your premises, on hardware you own. It can run with no path to the internet at all." },
    { q: "Can we prove nothing was altered?", a: "Sealed, tamper-evident hardware and continuous integrity checks produce evidence you can hand to auditors." },
    { q: "Who used AI, and for what?", a: "Every request is logged locally. The record is yours, and doesn't depend on a vendor's retention policy." },
    { q: "What if a vendor changes its terms?", a: "Your AI runs on hardware you own, so access doesn't depend on someone else's pricing, uptime or policy." },
  ],
};

/** Written like the periodic table, after Element 31 itself. */
export const e31Inside = {
  heading: "One quiet box, with everything it takes to run AI well",
  intro:
    "Underneath Czar is Substrate, the software that turns a sealed appliance into a working AI system you can govern. It arrives ready, so the system you accept is the system you run.",
  parts: [
    { n: 1, symbol: "Me", name: "Memory", line: "Assistants that remember context across sessions." },
    { n: 2, symbol: "Rt", name: "Retrieval", line: "Answers grounded in your documents, with citations." },
    { n: 3, symbol: "In", name: "Inference", line: "Your chosen models, served locally behind one API." },
    { n: 4, symbol: "Ad", name: "Adaptation", line: "Fine-tune open models on your data, on-premise." },
    { n: 5, symbol: "Ev", name: "Evaluation", line: "Tracing and quality checks for every AI operation." },
    { n: 6, symbol: "Wa", name: "Watchman", line: "Integrity verification and tamper-evident logs." },
    { n: 7, symbol: "Lb", name: "Local Bridge", line: "Connects only to the systems you approve." },
  ],
  waysHeading: "Three ways to use it",
  ways: [
    { title: "Branded appliance", line: "Your own application, sealed onto Czar and delivered under your name." },
    { title: "Team appliance", line: "A private AI workspace where your teams run the internal apps they need." },
    { title: "Platform direct", line: "Just the platform and its APIs, for engineering teams who build everything themselves." },
  ],
};

export const e31Steps: { heading: string; intro: string; items: Step[] } = {
  heading: "How we'd begin",
  intro: "If it isn't a fit, we'll tell you so.",
  items: [
    { title: "A short chat", line: "Thirty relaxed minutes about how you use AI today and what's on your mind." },
    { title: "Your numbers, together", line: "We look at your current AI spend and the use cases you care about." },
    { title: "An honest view", line: "A clear estimate, and a straight answer on whether an appliance fits." },
    { title: "A pilot, on your premises", line: "If it makes sense, you try it where your data already lives." },
  ],
};

export const e31Talk = {
  heading: "Hi, I'm Karan",
  body: "I'm your point of contact for Element 31 at 10xGrowth. Tell me a little about what you're working on, and I'll get back to you personally.",
  aside: "Not ready to fill in a form? Message me on WhatsApp instead.",
};

/** Shown on the page and in its structured data, so people and search engines read the same answers. */
export const e31Faqs: Faq[] = [
  {
    q: "Do our teams need to change how they use AI?",
    a: "Usually not. In the financial services case study, the appliance fitted into existing workflows, so people kept working the way they already did. What changed was where the work ran and what it cost.",
  },
  {
    q: "Can it run completely offline?",
    a: "Yes. Czar can run fully air-gapped with no path to the internet, or connect only to the internal systems you already secure. You can choose differently for each site.",
  },
  {
    q: "Which AI models can we run on it?",
    a: "Open-weight models of your choice, served locally behind a stable API. You can also fine-tune them on your own data, entirely on your premises, and keep the result.",
  },
  {
    q: "How is it priced?",
    a: "Instead of paying per token or per request, you pay for infrastructure you own, so the cost stays predictable as usage grows. Karan can take you through the purchase and subscription options.",
  },
  {
    q: "Is this only for banks and insurers?",
    a: "No. The need is sharpest there, but the same appliance suits any large enterprise with sensitive data or a growing AI bill: healthcare, legal, manufacturing, government and critical infrastructure.",
  },
  {
    q: "How do we get started?",
    a: "With a relaxed conversation. We'll look at how you use AI today and what it costs, and give you an honest view on whether an appliance makes sense. If it doesn't, we'll say so.",
  },
];
