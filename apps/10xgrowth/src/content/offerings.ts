import type { StaticImageData } from "next/image";
import ceoImage from "@/assets/ceo.jpeg";
import davidImage from "@/assets/david.jpeg";
import karanImage from "@/assets/karan.jpeg";
import type { LinkItem, PageMeta } from "./types";

interface Entry {
  title: string;
  line: string;
  points: string[];
}

/** One expert's offerings: what they cover, and the ways they deliver it. */
export interface Offerings {
  meta: PageMeta;
  person: { name: string; firstName: string; photo: StaticImageData; href: string };
  h1: string;
  sub: string;
  focus: Entry[];
  modes: Entry[];
  contact: { email: string; phone?: { display: string; href: string } };
  link: LinkItem;
  cta: { heading: string; body: string };
}

export const ajayOfferings: Offerings = {
  meta: {
    title: "Ajay's Offerings: Growth Systems and Revenue | 10xGrowth",
    description:
      "Ajay Sanghani's offerings at 10xGrowth: growth systems, revenue strategy and going to market, delivered as coaching, training or projects alongside your team.",
    path: "/ajay-offerings",
  },
  person: { name: "Ajay Sanghani", firstName: "Ajay", photo: ceoImage, href: "/Ajay-Sanghani" },
  h1: "Growth systems for ambitious businesses",
  sub: "Lasting growth comes from systems. Pick the area where your team needs help, and the way of working that suits your stage.",
  focus: [
    {
      title: "Growth systems",
      line: "A set of connected processes that produces leads, revenue and retention every single month.",
      points: ["Diagnose the real constraint on your growth", "Build the smallest complete system that removes it", "Install metrics and rhythms, so growth runs without heroics"],
    },
    {
      title: "Revenue strategy",
      line: "Most businesses have more revenue in them than they realise. It's locked behind the wrong packaging, pricing or follow-up.",
      points: ["Find the segments and channels that earn too little today", "Design pricing and packaging that converts better", "Build a playbook for retention and expansion"],
    },
    {
      title: "Going to market",
      line: "A great product with the wrong way to market is still a business that struggles.",
      points: ["Define the ideal customer and the message that reaches them", "Build acquisition channels that compound", "Design a sales process that converts at each stage"],
    },
  ],
  modes: [
    {
      title: "Coaching",
      line: "Direct, one-to-one work with founders and growth leads.",
      points: ["Weekly sessions on the most important decisions", "Accountability to keep the work on track", "Frameworks you can use straight away"],
    },
    {
      title: "Training",
      line: "Growth thinking and execution skills for your team.",
      points: ["Workshops from half a day to several days", "Customised to your stage and challenge", "Each one ends with a specific next action"],
    },
    {
      title: "Projects",
      line: "A hands-on build of your growth system.",
      points: ["We build and run it alongside your team", "A clear handover once it's proven", "An optional retainer to keep improving it"],
    },
  ],
  contact: { email: "ajay@10xGrowth.com" },
  link: { label: "How Ajay builds growth systems", href: "/Ajay-Sanghani-Growth-Systems" },
  cta: {
    heading: "Where are you, and where do you want to go?",
    body: "Whether you need a system, a strategy or clarity on what to do next, start with a free Discovery Meet.",
  },
};

export const davidOfferings: Offerings = {
  meta: {
    title: "David's Offerings: Innovation, Strategy, Leadership | 10xGrowth",
    description:
      "Prof. David Wittenberg's offerings at 10xGrowth: innovation, strategy and leadership, delivered as executive coaching, training or projects with your team.",
    path: "/david-offerings",
  },
  person: { name: "Prof. David Wittenberg", firstName: "David", photo: davidImage, href: "/David-Wittenberg" },
  h1: "Innovation, strategy and leadership",
  sub: "New ideas that work don't happen by accident. Choose the area your organisation wants to strengthen, and how you'd like to work with David.",
  focus: [
    {
      title: "Innovation",
      line: "Design Thinking is a proven, human-centred and fact-based process that helps you move first.",
      points: ["Move ahead of the competition", "Put the right policies, programmes and resources in place", "Master the five-step Design Thinking process"],
    },
    {
      title: "Strategy",
      line: "A thorough planning process gets you ready for both continuity and change.",
      points: ["Anticipate and cope with changes around you", "Base strategy on facts and figures", "Define where you want to go and the best way to get there"],
    },
    {
      title: "Leadership",
      line: "Great leadership can be learnt, and faster than most managers expect.",
      points: ["Get the best performance from your people", "Develop strong leaders at every level", "Master the traits, skills and practices of great leaders"],
    },
  ],
  modes: [
    {
      title: "Coaching",
      line: "You set the goals, and your coach points out ways past the obstacles.",
      points: ["New techniques to become more effective", "Work alone or with a team", "Use your gifts and reduce friction"],
    },
    {
      title: "Training",
      line: "Methods that help people apply what they learn.",
      points: ["Dynamic, memorable workshops and courses", "Current materials and methods", "Applied directly to work afterwards"],
    },
    {
      title: "Projects",
      line: "Expertise in running the project while you look after the regular work.",
      points: ["Work to global best practices", "Project design, management and leadership", "Hand it to us, or get expert guidance for your own team"],
    },
  ],
  contact: { email: "david@10xGrowth.com", phone: { display: "+91 70452 45483", href: "tel:+917045245483" } },
  link: { label: "How David works", href: "/David-Innovation-Strategy-Leadership" },
  cta: {
    heading: "What should your organisation be better at?",
    body: "Tell us in a free Discovery Meet. We'll suggest the area to start with and the lightest way to begin.",
  },
};

export const karanOfferings: Offerings = {
  meta: {
    title: "Karan's Offerings: Zoho CRM, Zoho One and WhatsApp | 10xGrowth",
    description:
      "Karan Grover's offerings at 10xGrowth: Zoho CRM, Zoho One and WhatsApp Business automation, delivered as setup, training and ongoing support for your team.",
    path: "/karan-offerings",
  },
  person: { name: "Karan Grover", firstName: "Karan", photo: karanImage, href: "/Karan-Grover" },
  h1: "Zoho and WhatsApp, working as one system",
  sub: "Many businesses run on ten or more disconnected tools. Zoho One and the WhatsApp Business API give sales, operations and customer care one place to work.",
  focus: [
    {
      title: "Zoho CRM",
      line: "A CRM is only worth having if the team uses it, so we build setups that take effort away.",
      points: ["Pipelines mapped to your real sales process", "Lead scoring, automation and follow-up sequences", "Live dashboards, so nothing slips"],
    },
    {
      title: "Zoho One",
      line: "When all your tools talk to each other, you stop losing revenue in the gaps between them.",
      points: ["Books, Campaigns, Desk, Projects and Analytics, connected", "One record of each customer for every team", "Workflows that replace manual work"],
    },
    {
      title: "WhatsApp automation",
      line: "Turn WhatsApp from a chat tool into a channel that brings in revenue.",
      points: ["Business API setup through official providers", "Sequences, broadcasts and lead nurture", "Support bots, notifications and re-engagement"],
    },
  ],
  modes: [
    {
      title: "Setup",
      line: "We design for how the business should work, and avoid copying the old process into a new tool.",
      points: ["Discover, design, build, test and launch", "Data moved from your existing tools", "Handover with documentation your team can own"],
    },
    {
      title: "Training",
      line: "The goal is a team that can run and grow the system itself.",
      points: ["Sessions for sales, operations, support and marketing", "Focused on daily work", "Recordings and SOPs for people who join later"],
    },
    {
      title: "Support",
      line: "Your systems should change as the business does.",
      points: ["A monthly retainer for continuous improvement", "Priority help with fixes, automations and integrations", "Quarterly reviews"],
    },
  ],
  contact: { email: "karan@10xGrowth.com" },
  link: { label: "How Karan sets up Zoho and WhatsApp", href: "/Karan-Zoho-Whatsapp" },
  cta: {
    heading: "Where is your biggest bottleneck?",
    body: "Start with a free conversation. We'll map out what your business needs, and what it doesn't.",
  },
};
