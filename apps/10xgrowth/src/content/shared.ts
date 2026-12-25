import type { Addition, ClientLogo, EngineItem, LinkItem, Partner, Story, Studio, TeamMember } from "./types";

import genLogo from "@/assets/trusted-logos/gen-logo-300x133-removebg-preview.png";
import aicLogo from "@/assets/trusted-logos/aic-anushakti.png";
import auLogo from "@/assets/trusted-logos/au-small-finance-bank.svg";
import pathcheckLogo from "@/assets/trusted-logos/PathCheck_Foundation_color_s -1-.png";
import travelpackLogo from "@/assets/trusted-logos/Travelpack_Black-removebg-preview.png";
import wgsLogo from "@/assets/trusted-logos/WGS_Logo.png";
import dnbLogo from "@/assets/trusted-logos/dun-bradstreet-vector-logo.png";
import bharatForgeLogo from "@/assets/trusted-logos/bharat-forge.png";
import deptLogo from "@/assets/trusted-logos/dept.jpg";
import deviSansthanLogo from "@/assets/trusted-logos/devi-sansthan.png";
import garwareLogo from "@/assets/trusted-logos/garware-technical.png";
import shaadiLogo from "@/assets/trusted-logos/shaadi.svg";
import hrPuzzleLogo from "@/assets/trusted-logos/thehrpuzzle.webp";

import zohoLogo from "@/assets/partner-logos/zoho.svg";
import yottaLogo from "@/assets/partner-logos/yotta.svg";
import aisensyLogo from "@/assets/partner-logos/aisensy.png";
import teamtraceLogo from "@/assets/partner-logos/teamtrace.webp";
import e31Logo from "@/assets/partner-logos/e31.svg";

import ceoImage from "@/assets/ceo.jpeg";
import davidImage from "@/assets/david.jpeg";
import santoshImage from "@/assets/santosh.jpeg";
import karanImage from "@/assets/karan.jpeg";
import arnabImage from "@/assets/arnab.jpeg";
import parthImage from "@/assets/parth.jpeg";
import spandanaImage from "@/assets/spandana.jpeg";
import lavanyaImage from "@/assets/lavanya.jpeg";

export const SITE_URL = "https://10xgrowth.com";
export const CONTACT_EMAIL = "team@10xgrowth.com";
export const CONTACT_PHONE_DISPLAY = "+91 99870 01201";
export const CONTACT_PHONE_HREF = "tel:+919987001201";
export const WHATSAPP_HREF = `https://wa.me/919987001201?text=${encodeURIComponent(
  "Hi 10xGrowth, I'd like to book a Discovery Meet.",
)}`;

/** The positioning in one sentence: the client keeps its team, we add what is missing. */
export const SITE_DESCRIPTION =
  "Keep your team and your tools. 10xGrowth adds experts, systems, AI agents and Studio on Demand where you need them. Start with a free Discovery Meet.";

// Two doors on every page: one for clients, one for people who want to contribute.
export const DISCOVERY_MEET_LABEL = "Book a Discovery Meet";
export const discoveryMeet: LinkItem = { label: DISCOVERY_MEET_LABEL, href: "/#contact" };
export const joinEcosystem: LinkItem = { label: "Join the ecosystem", href: "/join" };

export const additions: Addition[] = [
  { strand: "experts", name: "Experts", href: "/experts", short: "Senior people who work beside yours" },
  { strand: "systems", name: "Systems", href: "/systems", short: "Zoho, WhatsApp, cloud and project tools" },
  { strand: "agents", name: "AI agents", href: "/ai-agents", short: "Repeat work done, your team in charge" },
  { strand: "studio", name: "Studio on Demand", href: "/studio", short: "Vision, product, story and revenue" },
];

/**
 * Starting price of the Growth Sprint, e.g. "₹10,000 + GST". Shown on the home,
 * Studio and /studio/* pages as soon as it is set; leave undefined to show no price.
 */
export const GROWTH_SPRINT_FROM: string | undefined = undefined;
export const growthSprintTag = GROWTH_SPRINT_FROM ? `2 hours, from ${GROWTH_SPRINT_FROM}` : "2 hours, paid";
export const PRICE_LINE =
  "Priced by the value we agree to deliver and the time it takes. You'll know the price before any paid work starts.";

export const EXPERT_COUNT = 25;
export const CLIENT_COUNT = 50;

export const clientLogos: ClientLogo[] = [
  { name: "Global Ecovillage Network", logo: genLogo },
  { name: "AIC Anushakti", logo: aicLogo },
  { name: "AU Small Finance Bank", logo: auLogo },
  { name: "PathCheck Foundation", logo: pathcheckLogo },
  { name: "TravelPack", logo: travelpackLogo },
  { name: "WGS", logo: wgsLogo },
  { name: "Dun & Bradstreet", logo: dnbLogo },
  { name: "Bharat Forge", logo: bharatForgeLogo },
  { name: "Dept", logo: deptLogo },
  { name: "Devi Sansthan", logo: deviSansthanLogo },
  { name: "Garware Technical", logo: garwareLogo },
  { name: "Shaadi.com", logo: shaadiLogo },
  { name: "theHRpuzzle", logo: hrPuzzleLogo },
];

export const partners: Partner[] = [
  { name: "Zoho", line: "Business apps for sales, finance and HR.", href: "/partner/zoho", logo: zohoLogo },
  { name: "Yotta", line: "Sovereign cloud and AI infrastructure in India.", href: "/partner/yotta", logo: yottaLogo },
  { name: "AiSensy", line: "Official WhatsApp Business platform for campaigns and replies.", href: "/partner/aisensy", logo: aisensyLogo },
  { name: "TeamTrace", line: "Projects, time tracking and team capacity in one place.", href: "/partner/teamtrace", logo: teamtraceLogo },
  { name: "Element 31", line: "Czar, a private AI appliance that runs on your own network.", href: "/e31-czar-secure-ai-appliance", logo: e31Logo },
];

export const studios: Studio[] = [
  {
    slug: "vision",
    name: "Vision Studio",
    altName: "Leadership Vision",
    question: "Where are we going?",
    line: "Strategy, milestones and the problems worth solving.",
    weDo: "Think alongside your leaders on plans, strategy, milestones, problems to solve and who to serve.",
    youGet: "A living strategy and milestone map.",
    related: [{ label: "Growth Operating System", href: "/services/growth-operating-system" }],
  },
  {
    slug: "product",
    name: "Product Studio",
    altName: "Customer Product",
    question: "What do we offer, and to whom?",
    line: "Offers shaped around real customer problems.",
    weDo: "Shape specific offers for specific people, from real problems, through research, design thinking and MVPs.",
    youGet: "Offers tested with real customers.",
  },
  {
    slug: "story",
    name: "Story Studio",
    question: "Why should anyone care?",
    line: "Brand, content and visual communication.",
    weDo: "Brand, content and design across your website, social media and video.",
    youGet: "One brand voice and a steady flow of content.",
    related: [{ label: "Instagram Brand Story", href: "/services/instagram-brand-story" }],
  },
  {
    slug: "revenue",
    name: "Revenue Studio",
    question: "How does it become money?",
    line: "Campaigns, sales and partnerships.",
    weDo: "Campaigns, sales follow-up, WhatsApp, performance marketing and partnerships.",
    youGet: "A pipeline you can measure.",
    related: [
      { label: "WhatsApp Growth Engine", href: "/services/whatsapp-growth-engine" },
      { label: "Performance Marketing", href: "/services/performance-marketing" },
    ],
  },
];

export const engine: EngineItem[] = [
  { name: "Central Memory", href: "/studio#memory" },
  { name: "Research" },
  { name: "Data" },
  { name: "Process", href: "/services/growth-operating-system" },
  { name: "Project management", href: "/partner/teamtrace" },
  { name: "HR" },
  { name: "Operations and automation", href: "/services/zoho-business-operating-system" },
  { name: "Finance" },
  { name: "Tech and AI", href: "/ai-agents" },
  { name: "Content and visuals", href: "/services/instagram-brand-story" },
];

export const stories: Story[] = [
  {
    client: "AU Small Finance Bank",
    result: "Result coming soon",
    story: "[PLACEHOLDER: the challenge, what the studio did, one result]",
    isPlaceholder: true,
  },
  {
    client: "AIC Anushakti",
    result: "Find a technology, apply and pay, all online",
    story:
      "The Atal Incubation Centre at BARC helps industry take BARC technologies to market. We built its website and set up Zoho behind it: a technology catalogue, online applications, fee payments, bookings, CRM and accounts.",
    href: "/case-studies/aic-anushakti",
    logo: aicLogo,
    isPlaceholder: false,
  },
];

/** With none published, the home section and the "Stories" links are hidden too. */
export const publishedStories = stories.filter((s) => !s.isPlaceholder);

export const team: TeamMember[] = [
  {
    name: "Ajay Sanghani",
    called: "Ajay",
    role: "Lead Accelerator",
    line: "Founder of 10xGrowth. Growth systems, revenue strategy and going to market.",
    group: "lead",
    photo: ceoImage,
    linkedin: "https://www.linkedin.com/in/happyajay/",
    profile: "/Ajay-Sanghani",
  },
  {
    name: "David Wittenberg",
    role: "Chief Innovation Officer",
    line: "More than 50 years in innovation, strategy and leadership.",
    group: "lead",
    photo: davidImage,
    linkedin: "https://www.linkedin.com/in/davidfwittenberg/",
    profile: "/David-Wittenberg",
  },
  {
    name: "Parth Shah",
    role: "Lead Accelerator, Performance Marketing",
    line: "Paid ads, content, search and conversion, planned together.",
    group: "lead",
    photo: parthImage,
    linkedin: "https://www.linkedin.com/in/paarth-shah-626b6387",
    profile: "/Parth-Shah",
  },
  {
    name: "Lavanya Pathak",
    role: "Lead Accelerator, Brand & Design",
    line: "Brand identity, packaging, campaigns and websites.",
    group: "lead",
    photo: lavanyaImage,
    profile: "/Lavanya-Pathak",
  },
  {
    name: "Santosh Pawaskar",
    role: "Zoho specialist",
    line: "Leads Zoho delivery: CRM, custom apps, websites and online stores.",
    group: "specialist",
    photo: santoshImage,
    profile: "/Santosh-Pawaskar",
  },
  {
    name: "Karan Grover",
    role: "Zoho and WhatsApp specialist",
    line: "Zoho CRM, Zoho One and the WhatsApp Business API.",
    group: "specialist",
    photo: karanImage,
    linkedin: "https://www.linkedin.com/in/karangrover04/",
    profile: "/Karan-Grover",
  },
  {
    name: "Arnab Som",
    role: "AI Forward Deployed Engineer",
    line: "AI assistants, AI calling, portals and cloud.",
    group: "specialist",
    photo: arnabImage,
    profile: "/Arnab-Som",
  },
  {
    name: "Spandana Reddy",
    role: "Instagram specialist",
    line: "Personal brands, content and community on Instagram.",
    group: "specialist",
    photo: spandanaImage,
    profile: "/Spandana-Reddy",
  },
];
