import type { ClientLogo, EngineItem, LinkItem, Partner, Stat, Story, Studio, TeamMember } from "./types";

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
export const CONTACT_EMAIL = "info@10xgrowth.com";
export const CONTACT_PHONE_DISPLAY = "+91 98200 20753";
export const CONTACT_PHONE_HREF = "tel:+919820020753";
export const WHATSAPP_HREF = `https://wa.me/919820020753?text=${encodeURIComponent(
  "Hi 10xGrowth, I'd like to book a Discovery Meet.",
)}`;
export const JOIN_US_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Joining 10xGrowth")}`;

export const DISCOVERY_MEET_LABEL = "Book a Discovery Meet";
export const discoveryMeet: LinkItem = { label: DISCOVERY_MEET_LABEL, href: "/#contact" };

/**
 * Starting price of the Growth Sprint, e.g. "₹10,000 + GST". Shown on the home,
 * Studio and /studio/* pages as soon as it is set; leave undefined to show no price.
 */
export const GROWTH_SPRINT_FROM: string | undefined = undefined;
export const growthSprintTag = GROWTH_SPRINT_FROM ? `2 hours, from ${GROWTH_SPRINT_FROM}` : "2 hours, paid";
export const PRICE_LINE =
  "Priced by the value we agree to deliver and the time it takes. You'll know the price before any paid work starts.";

export const stats: Stat[] = [
  { value: "25", label: "experts" },
  { value: "50", label: "clients" },
];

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
  { name: "Zoho", line: "Business apps for sales, finance and HR.", url: "https://www.zoho.com", logo: zohoLogo },
  { name: "Yotta", line: "Sovereign cloud and AI infrastructure in India.", url: "https://yotta.com", logo: yottaLogo },
  { name: "AiSensy", line: "Official WhatsApp Business platform for campaigns and replies.", url: "https://www.aisensy.com", logo: aisensyLogo },
  { name: "TeamTrace", line: "Projects, time tracking and team capacity in one place.", url: "https://teamtrace.app", logo: teamtraceLogo },
  { name: "E31", line: "Czar, a private AI appliance that runs on your own network.", url: "https://e31.io", logo: e31Logo },
];

export const studios: Studio[] = [
  {
    slug: "vision",
    name: "Vision Studio",
    altName: "Leadership Vision",
    question: "Where are we going?",
    line: "Strategy, milestones and the problems worth solving.",
    weDo: "An ongoing thinking partner on short and long term plans, strategy, milestones, problems to solve and target audiences.",
    youGet: "A living strategy and milestone map.",
    accent: "blue",
    related: [{ label: "Growth Operating System", href: "/services/growth-operating-system" }],
  },
  {
    slug: "product",
    name: "Product Studio",
    altName: "Customer Product",
    question: "What do we offer, and to whom?",
    line: "Offers shaped around real customer problems.",
    weDo: "Specific offerings for specific audiences, built from real problems and opportunities, through research, design thinking and MVPs.",
    youGet: "Offers tested with real customers.",
    accent: "green",
  },
  {
    slug: "story",
    name: "Story Studio",
    question: "Why should anyone care?",
    line: "Brand, content and visual communication.",
    weDo: "Brand, content and visual communication across web, social and video.",
    youGet: "One brand voice and a steady content engine.",
    accent: "orange",
    related: [{ label: "Instagram Brand Story", href: "/services/instagram-brand-story" }],
  },
  {
    slug: "revenue",
    name: "Revenue Studio",
    question: "How does it become money?",
    line: "Campaigns, sales and partnerships.",
    weDo: "Campaigns, sales, WhatsApp, performance marketing and partnerships.",
    youGet: "A pipeline you can measure.",
    accent: "yellow",
    related: [
      { label: "WhatsApp Growth Engine", href: "/services/whatsapp-growth-engine" },
      { label: "Performance Marketing", href: "/services/performance-marketing" },
    ],
  },
];

export const engine: EngineItem[] = [
  { name: "Central Memory" },
  { name: "Research" },
  { name: "Data" },
  { name: "Process", href: "/services/growth-operating-system" },
  { name: "Project Management" },
  { name: "HR" },
  { name: "Operations (delivery and automation)", href: "/services/zoho-business-operating-system" },
  { name: "Finance" },
  { name: "Tech and AI" },
  { name: "Content and Visual production", href: "/services/instagram-brand-story" },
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

/** With none published, the home section and the "Stories" link are hidden too. */
export const publishedStories = stories.filter((s) => !s.isPlaceholder);

export const team: TeamMember[] = [
  {
    name: "Happy Ajay",
    role: "Lead Accelerator",
    group: "lead",
    photo: ceoImage,
    linkedin: "https://www.linkedin.com/in/happyajay/",
    profile: "/Happy-Ajay",
  },
  {
    name: "David Wittenberg",
    role: "Chief Innovation Officer",
    group: "lead",
    photo: davidImage,
    linkedin: "https://www.linkedin.com/in/davidfwittenberg/",
    profile: "/David-Wittenberg",
  },
  {
    name: "Parth Shah",
    role: "Lead Accelerator, Performance Marketing",
    group: "lead",
    photo: parthImage,
    linkedin: "https://www.linkedin.com/in/paarth-shah-626b6387",
    profile: "/Parth-Shah",
  },
  {
    name: "Lavanya Pathak",
    role: "Lead Accelerator, Brand & Design",
    group: "lead",
    photo: lavanyaImage,
    profile: "/Lavanya-Pathak",
  },
  {
    name: "Santosh Pawaskar",
    role: "Zoho",
    group: "specialist",
    photo: santoshImage,
    profile: "/Santosh-Pawaskar",
  },
  {
    name: "Karan Grover",
    role: "Zoho and WhatsApp",
    group: "specialist",
    photo: karanImage,
    linkedin: "https://www.linkedin.com/in/karangrover04/",
    profile: "/Karan-Grover",
  },
  {
    name: "Arnab Som",
    role: "AI Forward Deployed Engineer",
    group: "specialist",
    photo: arnabImage,
    profile: "/Arnab-Som",
  },
  {
    name: "Spandana Reddy",
    role: "Instagram growth",
    group: "specialist",
    photo: spandanaImage,
    profile: "/Spandana-Reddy",
  },
];
