import type { StaticImageData } from "next/image";
import {
  Boxes, CalendarClock, ClipboardList, Cloud, Cpu, Database, Gauge, GraduationCap, LayoutDashboard, Megaphone,
  MessagesSquare, ShieldCheck, Timer, Users, Workflow,
} from "lucide-react";
import type { Faq, FitPair, IconCard, LinkItem, PageMeta } from "./types";
import aisensyLogo from "@/assets/partner-logos/aisensy.png";
import teamtraceLogo from "@/assets/partner-logos/teamtrace.webp";
import yottaLogo from "@/assets/partner-logos/yotta.svg";
import zohoLogo from "@/assets/partner-logos/zoho.svg";

export interface PartnerPage {
  slug: string;
  name: string;
  logo: StaticImageData;
  meta: PageMeta;
  /** Notion "Type" of enquiries sent from this page. */
  subject: string;
  /** schema.org serviceType. */
  serviceType: string;
  /** Our relationship with them, said before the opening paragraph. */
  standing: string;
  h1: string;
  sub: string;
  problems: { heading: string; items: string[] };
  fit: { heading: string; pairs: FitPair[] };
  work: { heading: string; items: IconCard[] };
  product: { heading: string; intro: string; items: { name: string; line: string }[] };
  proof?: { title: string; line: string; link: LinkItem };
  /** What Karan and Arnab each bring to this product. */
  people: { karan: string; arnab: string };
  related?: LinkItem;
  faqs: Faq[];
  cta: { heading: string; body: string; question: string };
}

// Product facts below were read on the partners' own sites on 25 December 2026.
// Keep them to what those pages say, and don't add partner tiers, results or client names we can't back up.
export const partnerPages: PartnerPage[] = [
  {
    // Sources: https://www.zoho.com/ and https://www.zoho.com/one/
    slug: "zoho",
    name: "Zoho",
    logo: zohoLogo,
    meta: {
      title: "Zoho Partner in India: Setup and Support | 10xGrowth",
      description:
        "10xGrowth is a Zoho Authorized Partner in India. We choose, set up and connect Zoho CRM, Books, Creator and Zoho One around how your team works.",
      path: "/partner/zoho",
    },
    subject: "Partner: Zoho",
    serviceType: "Zoho implementation and support",
    standing: "Zoho Authorized Partner",
    h1: "Zoho, set up around how your team works",
    sub: "We help you pick the right Zoho apps, move your data in and connect them, so sales, accounts and support work from the same customer record.",
    problems: {
      heading: "When Zoho is worth a look",
      items: [
        "Leads sit in WhatsApp, email and three different spreadsheets.",
        "Sales closes a deal, then accounts types the same details again.",
        "You already pay for Zoho, but the team uses only a small part of it.",
        "Nobody can say what is in the pipeline without calling a meeting.",
      ],
    },
    fit: {
      heading: "Zoho fits around your process",
      pairs: [
        { bring: "How your team sells, bills and supports today", add: "The right Zoho apps, connected to each other" },
        { bring: "Customer details in five different places", add: "A clean move into one record" },
      ],
    },
    work: {
      heading: "What we do with Zoho",
      items: [
        { title: "Choose the apps", icon: Boxes, line: "We map how work moves through your team, then tell you which Zoho apps you need and which you can skip." },
        { title: "Set up CRM", icon: Database, line: "Pipeline, custom fields, automation and dashboards, with your existing data cleaned and moved in." },
        { title: "Build custom apps", icon: Workflow, line: "Zoho Creator apps for the work that standard software doesn't cover, such as applications and approvals." },
        { title: "Train the team", icon: GraduationCap, line: "Each team learns the screens it will use, so the system stays in use after we hand it over." },
      ],
    },
    product: {
      heading: "The Zoho apps worth knowing first",
      intro: "Zoho makes a wide set of business apps that can share data. You can start with one or two and add more later.",
      items: [
        { name: "Zoho CRM", line: "Leads, deals, follow-ups and sales reports." },
        { name: "Zoho Books", line: "Invoices, expenses and accounts." },
        { name: "Zoho Desk", line: "Customer support tickets in one queue." },
        { name: "Zoho Creator", line: "Custom apps built for your own process." },
        { name: "Bigin", line: "A simpler CRM for small teams." },
        { name: "Zoho One", line: "One bundle that covers sales, finance, HR and more." },
      ],
    },
    proof: {
      title: "What we built for AIC Anushakti",
      line: "A technology catalogue, online applications, payments, bookings, CRM and accounts for the Atal Incubation Centre at BARC.",
      link: { label: "Read the case study", href: "/case-studies/aic-anushakti" },
    },
    people: {
      karan: "Zoho CRM and Zoho One, from pipeline design to automation and dashboards.",
      arnab: "Integrations, portals and AI assistants that connect to your Zoho data.",
    },
    related: { label: "Zoho Business Operating System", href: "/services/zoho-business-operating-system" },
    faqs: [
      { q: "Do we need Zoho One, or just Zoho CRM?", a: "It depends on how many teams will use it. If only sales needs a system, CRM or Bigin is often enough. If sales, accounts, support and HR all need one, it makes sense to compare Zoho One. We go through this in the free Discovery Meet." },
      { q: "Can you fix a Zoho account that is already set up?", a: "Yes. We review what you have, find what the team avoids and why, then repair or simplify it. You don't have to start again." },
      { q: "Can you move our data from spreadsheets or another CRM?", a: "Yes. We clean the data, match it to the right fields and check a sample with you before the full move." },
      { q: "Can Zoho connect to WhatsApp and our website?", a: "Yes. Website forms can create leads in Zoho CRM, and WhatsApp can be connected so conversations and follow-ups are linked to the customer." },
    ],
    cta: {
      heading: "Tell us what you want Zoho to fix",
      body: "Start with a free Discovery Meet. Show us how work moves today, and we'll tell you where Zoho fits and where it doesn't.",
      question: "What do you want Zoho to do for you?",
    },
  },
  {
    // Source: https://yotta.com/ (Yotta Data Services) and its data centre pages
    slug: "yotta",
    name: "Yotta",
    logo: yottaLogo,
    meta: {
      title: "Yotta Partner: Cloud and GPUs in India | 10xGrowth",
      description:
        "Plan your move to Yotta with 10xGrowth. We help you choose between Shakti Cloud GPUs, Yntraa Cloud and colocation in India, then get your workload running.",
      path: "/partner/yotta",
    },
    subject: "Partner: Yotta",
    serviceType: "Cloud and AI infrastructure consulting",
    standing: "Our partner for cloud and AI infrastructure",
    h1: "Run your cloud and AI in India, on Yotta",
    sub: "Yotta runs cloud, GPUs and data centres in India. We help you work out what you need, plan the move and get your applications running on it.",
    problems: {
      heading: "Questions that bring teams to Yotta",
      items: [
        "Your customers or your board want data to stay in India.",
        "You need GPUs for an AI project, without buying the hardware.",
        "The cloud bill keeps rising and nobody can explain why.",
        "Your servers are ageing, and the next step isn't clear.",
      ],
    },
    fit: {
      heading: "You decide what runs where",
      pairs: [
        { bring: "Your applications and your data", add: "Sizing, a plan for the move, and the setup" },
        { bring: "Your rules on where data lives", add: "Cloud, GPUs and data centres in India" },
      ],
    },
    work: {
      heading: "How we help you get there",
      items: [
        { title: "Size the need", icon: Gauge, line: "We look at your applications, data and traffic, then work out how much computing power you need." },
        { title: "Plan the move", icon: ClipboardList, line: "What moves first, what stays where it is, and how to go back if something goes wrong." },
        { title: "Set up and migrate", icon: Cloud, line: "Cloud setup, databases and integrations, moved in stages and tested at each one." },
        { title: "Put AI to work", icon: Cpu, line: "Assistants, document search and voice tools, built for a real task in your business and run on the right GPUs." },
      ],
    },
    product: {
      heading: "What Yotta offers",
      intro: "Yotta describes itself as sovereign cloud and AI infrastructure for India, with data centres in the Mumbai region, Greater Noida and GIFT City.",
      items: [
        { name: "Shakti Cloud", line: "GPUs and AI tools, from a single workspace to large clusters." },
        { name: "Yntraa Cloud", line: "Public, private and hybrid cloud for business applications." },
        { name: "Colocation", line: "Space, power and connectivity for servers you own." },
        { name: "Managed services", line: "Day-to-day running of your infrastructure." },
      ],
    },
    people: {
      karan: "Your first contact. Karan understands the business need and keeps the project moving.",
      arnab: "Cloud setup, migration and AI deployment, from first test to live use.",
    },
    faqs: [
      { q: "Does hosting on Yotta make us compliant with Indian data rules?", a: "Not by itself. Keeping data in India can help with some requirements, but compliance also depends on your applications, your contracts and who can access the data. Involve your legal or compliance adviser early." },
      { q: "Can we rent GPUs instead of buying them?", a: "Yes. Yotta's Shakti Cloud offers GPUs as a cloud service. We help you estimate how much you need, and start small before you commit to more." },
      { q: "Do we have to move everything at once?", a: "No. We usually suggest starting with one application, checking its cost and speed, and then deciding on the rest." },
      { q: "We already use another cloud. Is it worth switching?", a: "Sometimes, and sometimes not. We compare your current cost, performance and data location with what Yotta offers. If staying put is the better choice, we'll say so." },
    ],
    cta: {
      heading: "Tell us what you need to run",
      body: "An AI project, a cloud move or a data centre decision: start with a free Discovery Meet and we'll help you size it.",
      question: "What do you want to run, and where does it run today?",
    },
  },
  {
    // Sources: https://aisensy.com/ and https://aisensy.com/partner
    slug: "aisensy",
    name: "AiSensy",
    logo: aisensyLogo,
    meta: {
      title: "AiSensy Partner: WhatsApp API Setup | 10xGrowth",
      description:
        "Get started on AiSensy with 10xGrowth. We set up the WhatsApp Business API, message templates, broadcasts and chatbots, and connect them to your CRM.",
      path: "/partner/aisensy",
    },
    subject: "Partner: AiSensy",
    serviceType: "AiSensy and WhatsApp Business API setup",
    standing: "Our partner for WhatsApp",
    h1: "Sell and support on WhatsApp, with AiSensy",
    sub: "AiSensy is a platform built on the official WhatsApp Business API. We set it up, write the first campaigns with you and connect it to the tools you already use.",
    problems: {
      heading: "Signs you've outgrown the WhatsApp app",
      items: [
        "Customer chats live on one person's phone.",
        "Messages go unanswered in the evening and on Sundays.",
        "You send offers by hand, one broadcast list at a time.",
        "You can't tell which WhatsApp message led to a sale.",
      ],
    },
    fit: {
      heading: "Your customers still talk to your people",
      pairs: [
        { bring: "Customers who've agreed to hear from you", add: "The official API, templates and the first campaigns" },
        { bring: "The people who reply", add: "One inbox, with bots for the simple questions" },
      ],
    },
    work: {
      heading: "What we set up for you",
      items: [
        { title: "Your WhatsApp API account", icon: ShieldCheck, line: "Business verification, number and profile, with the paperwork checked before it goes in." },
        { title: "Templates and campaigns", icon: Megaphone, line: "Message templates written for approval, and a first broadcast to customers who agreed to hear from you." },
        { title: "Chatbots and team inbox", icon: MessagesSquare, line: "Quick answers to common questions, with a clear handover to a person on your team." },
        { title: "CRM connection", icon: Workflow, line: "New chats become leads, and follow-ups go out on time. We can connect this to Zoho CRM." },
      ],
    },
    product: {
      heading: "What you can do on AiSensy",
      intro: "AiSensy says more than 2.5 lakh businesses use its platform. These are the parts worth knowing first.",
      items: [
        { name: "Broadcasts", line: "Offers, reminders and updates to people who opted in." },
        { name: "Chatbots", line: "Automatic replies and guided conversations." },
        { name: "Click-to-WhatsApp ads", line: "Ads that open a chat instead of a web page." },
        { name: "WhatsApp Forms", line: "Details collected inside the chat." },
        { name: "WhatsApp Payments", line: "Customers pay without leaving the conversation." },
        { name: "WhatsApp Catalog", line: "Your products, ready to browse in chat." },
      ],
    },
    people: {
      karan: "WhatsApp Business API setup, broadcasts, support bots and lead follow-up.",
      arnab: "AI assistants and custom integrations for conversations that need more than a simple bot.",
    },
    related: { label: "WhatsApp Growth Engine", href: "/services/whatsapp-growth-engine" },
    faqs: [
      { q: "How is this different from the WhatsApp Business app?", a: "The app suits one person or a small team replying by hand. The API, used through a platform like AiSensy, adds a shared inbox, automation, larger campaigns and connections to your other software." },
      { q: "Can we message anyone whose number we have?", a: "No. WhatsApp expects people to have agreed to hear from you, and campaign messages need an approved template. We help you collect consent properly, which also protects your number from being blocked." },
      { q: "Can we keep our current WhatsApp number?", a: "Often, yes. It depends on how the number is used today, so we check it before changing anything." },
      { q: "What does it cost?", a: "There are three parts: the AiSensy plan, WhatsApp's own message charges and our setup work. The first two depend on how much you send, so we estimate them with you before you start." },
    ],
    cta: {
      heading: "Tell us how you use WhatsApp today",
      body: "Start with a free Discovery Meet. We'll look at your chats, your customer list and what should happen automatically.",
      question: "What do you want WhatsApp to do for your business?",
    },
  },
  {
    // Source: https://teamtrace.app/ (monitoring features deliberately left out)
    slug: "teamtrace",
    name: "TeamTrace",
    logo: teamtraceLogo,
    meta: {
      title: "TeamTrace Partner: Projects and Timesheets | 10xGrowth",
      description:
        "Set up TeamTrace with 10xGrowth. Bring projects, timesheets and team capacity into one place, with a rollout your team will understand and keep using.",
      path: "/partner/teamtrace",
    },
    subject: "Partner: TeamTrace",
    serviceType: "TeamTrace setup and rollout",
    standing: "Our partner for projects and time",
    h1: "See where your team's time goes, with TeamTrace",
    sub: "TeamTrace brings projects, timesheets and capacity into one place. We set it up around your projects and help your team get used to it.",
    problems: {
      heading: "What it helps you answer",
      items: [
        "Which projects are making money, and which are running over?",
        "Who has room for new work next week, and who is overloaded?",
        "Why do timesheets take days to collect before every invoice?",
        "Can we promise this delivery date with the team we have?",
      ],
    },
    fit: {
      heading: "Your projects, easier to see",
      pairs: [
        { bring: "Projects as they really run", add: "Boards and timesheets that match" },
        { bring: "A team that has to trust it", add: "A rollout that explains what's recorded, and why" },
      ],
    },
    work: {
      heading: "How we roll it out",
      items: [
        { title: "Set up your projects", icon: LayoutDashboard, line: "Projects, tasks and stages that match how you already deliver work." },
        { title: "Make timesheets simple", icon: Timer, line: "Clear categories and approvals, so filling one in is quick and billing is easier." },
        { title: "Plan capacity", icon: CalendarClock, line: "A view of who is working on what, and a weekly habit for using it to plan." },
        { title: "Bring the team along", icon: Users, line: "We explain what is recorded and why, start with one team, and fix what gets in the way." },
      ],
    },
    product: {
      heading: "What's inside TeamTrace",
      intro: "It is a good match for IT services, agencies, support teams and other businesses that sell their people's time.",
      items: [
        { name: "Project boards", line: "Kanban and Scrum boards for day-to-day work." },
        { name: "Timesheets", line: "Hours by person, project and task." },
        { name: "Project billing and budgets", line: "Planned cost next to actual cost." },
        { name: "Capacity planning", line: "Who is free, who is full, and when." },
        { name: "Scheduling and leave", line: "Shifts and time off in one calendar." },
      ],
    },
    people: {
      karan: "Understands how your team works today and plans a rollout people will follow.",
      arnab: "Connects TeamTrace to your other systems and builds the dashboards you need.",
    },
    faqs: [
      { q: "Will our team feel they're being watched?", a: "They might, if it's introduced badly. We suggest starting with projects and timesheets, and telling everyone what is recorded, who sees it and how it will be used. You decide which features to turn on." },
      { q: "How is this different from a task board?", a: "A task board shows what needs doing. TeamTrace also shows how long the work takes, what it costs and who has time for more." },
      { q: "Can we try it with one team first?", a: "Yes, and we recommend it. One team and a few live projects will show you what to change before everyone else joins." },
      { q: "We already use Zoho. Do we need TeamTrace too?", a: "Maybe not. Zoho has its own project tools. We'll compare both against how you plan and bill your work, and suggest the simpler option." },
    ],
    cta: {
      heading: "Tell us how you track projects today",
      body: "Start with a free Discovery Meet. We'll look at how you plan, record and bill time, and whether TeamTrace fits.",
      question: "What do you want to see more clearly in your team's work?",
    },
  },
];
