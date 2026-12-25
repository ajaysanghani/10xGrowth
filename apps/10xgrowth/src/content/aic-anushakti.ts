import { CalendarCheck, CreditCard, Database, FileText, LibraryBig, ShieldCheck } from "lucide-react";
import type { CtaContent, FitPair, IconCard, PageMeta } from "./types";
import { discoveryMeet } from "./shared";

export const aicMeta: PageMeta = {
  title: "AIC Anushakti Case Study: Website and Zoho | 10xGrowth",
  description:
    "How 10xGrowth built the AIC Anushakti website and set up Zoho behind it: technology catalogue, online applications, payments, bookings, CRM and accounts.",
  path: "/case-studies/aic-anushakti",
};

export const aicWebsite = "https://www.aicanushakti.org";

export const aicHero = {
  h1: "Find a technology, apply and pay, all online",
  sub: "We built the website for the Atal Incubation Centre at BARC, and set up the Zoho system that runs behind it.",
};

export const aicFacts = [
  { label: "Client", value: "AIC Anushakti, the Atal Incubation Centre at BARC, Mumbai" },
  { label: "What we did", value: "Website and Zoho implementation" },
  { label: "Completed", value: "November 2026" },
];

export const aicChallenge = [
  "AIC Anushakti helps industry take technologies developed at the Bhabha Atomic Research Centre to market, with more than 250 technologies listed among its achievements. For a company, licensing one takes several steps: find the right technology, apply, go through the evaluation, pay the fee and sign the agreement.",
  "The centre needed a website that could bring companies in and take their applications and payments, and one system behind it for its team to manage applications, payments and records.",
];

export const aicPairs: { heading: string; pairs: FitPair[] } = {
  heading: "The centre kept its process. We built around it.",
  pairs: [
    { bring: "Hundreds of technologies, and the people who know them", add: "A catalogue the team can update themselves" },
    { bring: "The steps to evaluate and license one", add: "Applications, documents and payments, online" },
    { bring: "Existing customer records", add: "Zoho CRM and accounts, with the data moved in" },
  ],
};

export const aicBuilt: { heading: string; items: IconCard[] } = {
  heading: "What we built",
  items: [
    { title: "Technology catalogue", icon: LibraryBig, line: "Every listed technology has its own page. The details come from Zoho Creator, where the centre's team can add and update them." },
    { title: "Applications", icon: FileText, line: "Online forms, with PDF documents and notifications created automatically." },
    { title: "Payments", icon: CreditCard, line: "Fees collected online through a connected payment gateway." },
    { title: "Incubation bookings", icon: CalendarCheck, line: "A module for booking the centre's incubation services." },
    { title: "CRM and accounts", icon: Database, line: "Existing data moved into Zoho CRM, with an accounts module set up alongside it." },
    { title: "Email and security", icon: ShieldCheck, line: "Team email accounts set up, and data security and compliance covered as part of the project." },
  ],
};

export const aicChange = {
  heading: "What changed",
  items: [
    { title: "For companies", line: "One place to find a technology, read about it, apply, and pay the fee once the centre has evaluated the application." },
    { title: "For the centre's team", line: "Applications, customer records and accounts in connected Zoho apps, and a catalogue they can update themselves." },
  ],
};

export const aicTeam = {
  heading: "Who delivered it",
  people: ["Santosh Pawaskar", "Karan Grover"],
  links: [
    { label: "How we work with Zoho", href: "/partner/zoho" },
    { label: "Zoho Business Operating System", href: "/services/zoho-business-operating-system" },
  ],
};

export const aicCta: CtaContent = {
  heading: "Running an incubator, or any programme with applications?",
  body: "Start with a free Discovery Meet. Show us how it works today, and we'll tell you what could run on one system.",
  primary: discoveryMeet,
};
