import type { StaticImageData } from "next/image";
import ceoImage from "@/assets/ceo.jpeg";
import davidImage from "@/assets/david.jpeg";
import karanImage from "@/assets/karan.jpeg";
import type { LinkItem, PageMeta } from "./types";

/** How one expert works, in their own words. Quotes are theirs: change them only with their say-so. */
export interface Approach {
  meta: PageMeta;
  person: { name: string; firstName: string; title: string; photo: StaticImageData; href: string };
  video?: string;
  h1: string;
  sub: string;
  challenge: { heading: string; intro: string; items: string[]; quote: string };
  shift: { heading: string; intro: string; items: { title: string; line: string }[] };
  why: { heading: string; items: string[]; quote: string };
  offerings: { heading: string; items: { title: string; promise: string; points: string[]; quote: string }[] };
  modes: { heading: string; items: { title: string; line: string; points: string[] }[] };
  forYou: { items: string[]; notFor: string };
  links: LinkItem[];
  cta: { heading: string; body: string };
}

export const ajayApproach: Approach = {
  meta: {
    title: "Growth Systems for Founders | Ajay Sanghani, 10xGrowth",
    description:
      "How Ajay Sanghani builds growth systems, revenue strategy and a repeatable way to market alongside your own team, through coaching, workshops and projects.",
    path: "/Ajay-Sanghani-Growth-Systems",
  },
  person: { name: "Ajay Sanghani", firstName: "Ajay", title: "Founder and Lead Accelerator", photo: ceoImage, href: "/Ajay-Sanghani" },
  h1: "Systems beat hustle",
  sub: "I help founders build growth engines that can scale, so revenue compounds on its own momentum and doesn't need heroic effort.",
  challenge: {
    heading: "Why ambitious businesses hit a growth ceiling",
    intro: "Most growth-stage companies have a good product and a hard-working team. They stall because:",
    items: [
      "Growth depends on the founder's personal hustle, and there's no repeatable system behind it.",
      "Marketing and sales are disconnected, so leads fall through the gaps.",
      "The ideal customer and the message aren't clear, so every deal feels like a custom sale.",
      "Revenue is lumpy: a few big wins that don't compound.",
    ],
    quote: "The problem isn't effort. It's that effort isn't building anything that lasts.",
  },
  shift: {
    heading: "From hustle to growth that compounds",
    intro: "The businesses that scale fastest have one thing in common: they build systems, not campaigns.",
    items: [
      { title: "Growth systems", line: "Repeatable processes that produce leads, revenue and retention every month without heroics." },
      { title: "Revenue strategy", line: "Clarity on the changes that matter most for revenue, and a playbook to make them consistently." },
      { title: "Going to market", line: "A way to market that finds product-market fit faster and turns it into steady acquisition." },
    ],
  },
  why: {
    heading: "Why Ajay",
    items: [
      "Built and scaled multiple businesses from zero to revenue",
      "Worked hands-on with 50+ founders across D2C, SaaS and services",
      "Founder of 10xGrowth, the company behind these pages",
      "Deep operator experience across going to market, sales systems and retention",
      "Every engagement ends with a running system your team can use",
    ],
    quote: "I don't sell strategy. I build the machine with you.",
  },
  offerings: {
    heading: "Three ways Ajay can help",
    items: [
      {
        title: "Growth system design",
        promise: "A growth engine that runs without you.",
        points: ["A full audit of how you grow today", "Design and build of the missing layer", "Metrics and rhythms to keep it compounding"],
        quote: "Growth that requires the founder's presence every day isn't a system, it's a job.",
      },
      {
        title: "Revenue strategy",
        promise: "Find the money you're leaving on the table.",
        points: ["Ideal customers and which segments come first", "Pricing and packaging", "A playbook for retention and expansion"],
        quote: "Revenue strategy is not a spreadsheet. It's knowing exactly who to sell what, at what price, and in what order.",
      },
      {
        title: "Going to market",
        promise: "Find product-market fit and build the engine to scale it.",
        points: ["Messaging and positioning that converts", "Channel choice and an acquisition playbook", "A sales process from first touch to close"],
        quote: "The best GTM motion is the one that finds the fastest path from unknown to trusted.",
      },
    ],
  },
  modes: {
    heading: "How we'd work together",
    items: [
      {
        title: "Founder coaching",
        line: "Weekly one-to-one with the founder or growth lead.",
        points: ["Focused on the week's most important decisions", "Accountability that keeps the work on track"],
      },
      {
        title: "Team workshops",
        line: "Half a day to several days.",
        points: ["Fitted to your stage, team and challenge", "Every session ends with a specific action plan"],
      },
      {
        title: "Growth projects",
        line: "A hands-on build of your growth system.",
        points: ["We build and run the system alongside your team", "A clear handover once the system is proven"],
      },
    ],
  },
  forYou: {
    items: [
      "You're a founder or growth lead at a scaling business.",
      "Revenue is inconsistent, or depends on your personal effort.",
      "You know what to do but can't get traction on it.",
      "You want a system as well as advice.",
    ],
    notFor: "If you're looking for a quick-fix campaign, or a deck of ideas with no one to carry them out, this isn't the right fit.",
  },
  links: [
    { label: "About Ajay", href: "/Ajay-Sanghani" },
    { label: "All of Ajay's offerings", href: "/ajay-offerings" },
  ],
  cta: {
    heading: "Where does growth stop when you do?",
    body: "Whether you need a growth system, a revenue strategy or a better way to market, start with a free Discovery Meet.",
  },
};

export const davidApproach: Approach = {
  meta: {
    title: "Innovation, Strategy and Leadership | Prof. David Wittenberg",
    description:
      "How Prof. David Wittenberg turns insight into innovation, strategy into action and leadership into results, through coaching, training and projects.",
    path: "/David-Innovation-Strategy-Leadership",
  },
  person: { name: "Prof. David Wittenberg", firstName: "David", title: "Chief Innovation Officer", photo: davidImage, href: "/David-Wittenberg" },
  video: "/David-Innovation.mp4",
  h1: "Insight wins. Ideas don't.",
  sub: "I help leaders turn insight into innovation, strategy into action, and leadership into measurable results.",
  challenge: {
    heading: "Why smart organisations still struggle to execute",
    intro: "Most organisations have plenty of ideas. They fail because:",
    items: [
      "Innovation is treated as brainstorming, when it needs disciplined problem-solving.",
      "Strategy stops at vision statements and decks.",
      "Leadership development aims for inspiration and leaves behaviour unchanged.",
      "Teams agree on the goals and pull in different directions.",
    ],
    quote: "The cost isn't confusion. It's missed growth, slow execution, and unrealized potential.",
  },
  shift: {
    heading: "The advantage is insight",
    intro: "My work has one focus: helping leaders make better decisions and act on them.",
    items: [
      { title: "Innovation", line: "Innovation that succeeds is built on deep insight." },
      { title: "Strategy", line: "Strategy that works is built on clear choices." },
      { title: "Leadership", line: "Leadership that delivers is built on aligned behaviour." },
    ],
  },
  why: {
    heading: "Why David",
    items: [
      "50 years of hands-on consulting, training and executive coaching",
      "Former CEO of an innovation consultancy and professor of innovation",
      "Author of The Executive's Guide to Innovation",
      "Applied Design Thinking to challenges worth hundreds to thousands of crores",
      "Built and scaled multiple $1M+ solutions",
    ],
    quote: "I don't sell frameworks. I help organizations win.",
  },
  offerings: {
    heading: "Three ways David can help",
    items: [
      {
        title: "Design Thinking and innovation",
        promise: "Innovation that people adopt.",
        points: ["Human-centred, fact-based and repeatable", "Focused on finding high-value insights", "Solutions that are meaningful, viable and accepted"],
        quote: "Innovation succeeds when insight comes before ideas.",
      },
      {
        title: "Strategy",
        promise: "A plan to win.",
        points: ["Clear, based on data and ready to execute", "Fits your internal realities to what the market shows", "Produces real choices, priorities and initiatives"],
        quote: "Strategy is not vision. It's decision.",
      },
      {
        title: "Leadership",
        promise: "Leadership that changes behaviour and outcomes.",
        points: ["Goals and actions that line up", "Proven leadership frameworks", "Includes advanced Leadership Action Logics"],
        quote: "Leadership matters only when it produces results.",
      },
    ],
  },
  modes: {
    heading: "How we'd work together",
    items: [
      {
        title: "Executive coaching",
        line: "One-to-one with senior leaders and boards.",
        points: ["Deep reflection and structured questioning", "Change that lasts because it's self-driven"],
      },
      {
        title: "Training",
        line: "Interactive workshops.",
        points: ["Half a day to several days", "Customised for your organisation"],
      },
      {
        title: "Projects",
        line: "Hands-on innovation, strategy and leadership initiatives.",
        points: ["Your people build the skill while the work gets done", "Guided teams or full execution"],
      },
    ],
  },
  forYou: {
    items: [
      "You're a CXO, founder or senior leader.",
      "You're tired of ideas that don't scale or stick.",
      "You want clarity.",
      "You value execution as much as thinking.",
    ],
    notFor: "If you want motivation without change, this isn't the right fit.",
  },
  links: [
    { label: "About David", href: "/David-Wittenberg" },
    { label: "Workshops and formats, with prices", href: "/David-Workshop" },
    { label: "All of David's offerings", href: "/david-offerings" },
  ],
  cta: {
    heading: "Which decision has been waiting too long?",
    body: "Bring it to a free Discovery Meet. We'll work out whether you need coaching, training or a project.",
  },
};

export const karanApproach: Approach = {
  meta: {
    title: "Zoho and WhatsApp for Growing Teams | Karan Grover, 10xGrowth",
    description:
      "How Karan Grover replaces scattered tools with connected Zoho and WhatsApp systems that your own team can own, from setup and training to ongoing support.",
    path: "/Karan-Zoho-Whatsapp",
  },
  person: { name: "Karan Grover", firstName: "Karan", title: "Zoho and WhatsApp automation expert", photo: karanImage, href: "/Karan-Grover" },
  h1: "Automate the chaos",
  sub: "I help businesses replace scattered tools and manual work with Zoho and WhatsApp systems that run themselves.",
  challenge: {
    heading: "Why growing businesses drown in operations",
    intro: "Most growing businesses don't lose deals because of the product. They lose them in the gaps between their tools:",
    items: [
      "The CRM isn't used, and follow-ups live in WhatsApp groups and spreadsheets.",
      "Sales, operations and finance each run on different tools that don't connect.",
      "WhatsApp is only for replying, with no automation, campaigns or tracking.",
      "Customer data is scattered, so nobody sees the whole customer.",
    ],
    quote: "The cost isn't just inefficiency. It's revenue that slips through gaps no one can see.",
  },
  shift: {
    heading: "One platform, and a clear view of it",
    intro: "Zoho One and the WhatsApp Business API let you run a modern, automated business without an enterprise budget.",
    items: [
      { title: "Zoho CRM", line: "A CRM your team uses, with pipelines, automation and dashboards built for how your business works." },
      { title: "Zoho One", line: "Sales, finance, support, marketing and projects on one connected platform." },
      { title: "WhatsApp automation", line: "Sequences, broadcasts, bots and transactional messages that run day and night." },
    ],
  },
  why: {
    heading: "Why Karan",
    items: [
      "Deep hands-on experience across the full Zoho range",
      "WhatsApp Business API specialist, from setup to advanced automation",
      "Designs systems your team can own and extend without depending on a consultant",
      "Has moved businesses off spreadsheets, older CRMs and WhatsApp groups",
      "Zoho One implementations across sales, operations, finance and customer success",
    ],
    quote: "I don't install software. I build the operating system your business needs to scale.",
  },
  offerings: {
    heading: "Three ways Karan can help",
    items: [
      {
        title: "Zoho CRM and Zoho One",
        promise: "Your entire business on one connected platform.",
        points: ["Custom pipeline and module design", "Full Zoho One integration", "Automation, scoring and live dashboards"],
        quote: "When all your tools talk to each other, you stop losing revenue in the gaps between them.",
      },
      {
        title: "WhatsApp Business automation",
        promise: "From replying to customers to reaching out to them.",
        points: ["WhatsApp Business API setup and integration", "Sequences, broadcasts and lead nurture", "Support bots and transactional notifications"],
        quote: "The businesses that automate it first will win.",
      },
      {
        title: "Customer engagement",
        promise: "The full lifecycle, from lead to loyal customer.",
        points: ["Automation across channels", "Playbooks for retention and re-engagement", "Customer health scores and alerts"],
        quote: "Acquisition gets the customer. Engagement is what makes them stay and spend more.",
      },
    ],
  },
  modes: {
    heading: "From discovery to a system your team owns",
    items: [
      {
        title: "Setup and implementation",
        line: "The whole journey: discover, design, build, test and launch.",
        points: ["Data migration from your current tools", "Handover with documentation"],
      },
      {
        title: "Training",
        line: "Practical sessions for each role.",
        points: ["Focused on daily work", "Recorded, with SOPs for people who join later"],
      },
      {
        title: "Ongoing support",
        line: "A Zoho expert in your corner as you grow.",
        points: ["A monthly retainer for continuous improvement", "Priority help with fixes, automations and integrations"],
      },
    ],
  },
  forYou: {
    items: [
      "You're running sales or operations on WhatsApp groups and spreadsheets.",
      "You have a CRM the team doesn't use.",
      "You want to automate repeated customer messages.",
      "You're ready to invest in systems that grow with you.",
    ],
    notFor: "If you want a quick install and nobody will use or maintain it, this isn't the right fit.",
  },
  links: [
    { label: "About Karan", href: "/Karan-Grover" },
    { label: "All of Karan's offerings", href: "/karan-offerings" },
    { label: "WhatsApp Growth Engine", href: "/services/whatsapp-growth-engine" },
  ],
  cta: {
    heading: "What is your team copying from one screen to another?",
    body: "Whether you need Zoho CRM, all of Zoho One, WhatsApp automation or a mix, start with a free Discovery Meet and we'll map it.",
  },
};
