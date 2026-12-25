import type { StaticImageData } from "next/image";
import {
  BarChart3, Bot, Camera, Cloud, Compass, Database, GraduationCap, Heart, LayoutDashboard, Lightbulb, MessageCircle, MousePointerClick,
  Package, Palette, PenTool, PhoneCall, Rocket, Search, Settings, ShoppingCart, TrendingUp, Users, Workflow, Wrench, type LucideIcon,
} from "lucide-react";
import type { LinkItem, PageMeta } from "./types";
import { CONTACT_PHONE_HREF } from "./shared";
import arnabImage from "@/assets/arnab.jpeg";
import ceoImage from "@/assets/ceo.jpeg";
import davidImage from "@/assets/david.jpeg";
import karanImage from "@/assets/karan.jpeg";
import lavanyaImage from "@/assets/lavanya.jpeg";
import parthImage from "@/assets/parth.jpeg";
import santoshImage from "@/assets/santosh.jpeg";
import spandanaImage from "@/assets/spandana.jpeg";

export interface Specialist {
  meta: PageMeta;
  name: string;
  firstName: string;
  title: string;
  photo: StaticImageData;
  linkedin?: string;
  tagline?: string;
  bio: string[];
  expertise: { title: string; icon: LucideIcon; description: string; /** Path of a short introduction video. */ video?: string }[];
  work?: { label: string; title: string; description: string; link: LinkItem };
  projects?: { label: string; title: string; description: string }[];
  /** Who the projects were done with, when it wasn't 10xGrowth. */
  projectsNote?: string;
  /** Pages that say more about this person's work. The first is the main one. */
  links: LinkItem[];
  /** Sends "Talk to ..." to WhatsApp instead of the enquiry form. */
  whatsappHref?: string;
  cta: { heading: string; body: string };
}

export const santosh: Specialist = {
  meta: {
    title: "Santosh Pawaskar | Zoho Expert",
    description:
      "Meet Santosh Pawaskar, Zoho expert and Delivery Head at 10xGrowth. Zoho One, CRM, Creator apps, websites and e-commerce, set up around how your team works.",
    path: "/Santosh-Pawaskar",
  },
  name: "Santosh Pawaskar",
  firstName: "Santosh",
  title: "Zoho Expert",
  photo: santoshImage,
  bio: [
    "Santosh Pawaskar leads delivery for Zoho and e-commerce technologies at 10xGrowth, taking projects from the first requirement to a system the client's own team runs.",
    "Santosh is also a tech scale-up coach and consultant at 3S Learning, and writes about using Zoho to give customers of small and medium businesses a better experience.",
  ],
  expertise: [
    { title: "Zoho One & CRM", icon: Database, description: "CRM, data migration and accounts set up as one system, so each customer record lives in one place." },
    { title: "Zoho Creator Apps", icon: Workflow, description: "Custom apps for the work standard software doesn't cover, with data your team can update without a developer." },
    { title: "Websites & Portals", icon: LayoutDashboard, description: "Websites connected to Zoho, with online forms, documents, notifications and payments built in." },
    { title: "E-commerce", icon: ShoppingCart, description: "Online stores linked to stock, billing and support, so an order doesn't have to be typed in twice." },
  ],
  work: {
    label: "Incubator",
    title: "AIC Anushakti: website and Zoho",
    description: "A technology catalogue, online applications, payments, bookings, CRM and accounts for the Atal Incubation Centre at BARC.",
    link: { label: "Read the case study", href: "/case-studies/aic-anushakti" },
  },
  links: [{ label: "See our Zoho services", href: "/services/zoho-business-operating-system" }],
  cta: {
    heading: "Is your business running on too many spreadsheets?",
    body: "Tell us how work moves through your team today. We'll show you where Zoho can take over, and where it shouldn't.",
  },
};

export const parth: Specialist = {
  meta: {
    title: "Parth Shah | Lead Accelerator, Performance Marketing",
    description:
      "Meet Parth Shah, Lead Accelerator for performance marketing at 10xGrowth. Paid ads, content, search and conversion, planned together and measured by results.",
    path: "/Parth-Shah",
  },
  name: "Parth Shah",
  firstName: "Parth",
  title: "Lead Accelerator, Performance Marketing",
  photo: parthImage,
  linkedin: "https://www.linkedin.com/in/paarth-shah-626b6387",
  bio: [
    "Parth Shah leads performance marketing at 10xGrowth with a simple formula: content + performance = results. Ads bring people in, and the content gives them a reason to stay and buy.",
    "Parth also works with brands through Your Brand's Story, across website content strategy, social media, paid ads, and web design and development.",
  ],
  expertise: [
    { title: "Paid Social & Search Ads", icon: MousePointerClick, description: "Campaigns on Meta, LinkedIn and Google, aimed at the customers you want and the searches they make." },
    { title: "Content & Social Media", icon: PenTool, description: "Website content strategy and social media plans that support the ads instead of running separately." },
    { title: "SEO & Conversion", icon: Search, description: "Pages people can find through search, and that turn more of your visitors into enquiries." },
    { title: "Tracking & Reporting", icon: BarChart3, description: "Clear reports on what you spent, what it brought in and what to change next." },
  ],
  links: [{ label: "See our performance marketing services", href: "/services/performance-marketing" }],
  cta: {
    heading: "Do you know which of your ads bring in customers?",
    body: "Tell us what you spend today and what you want from it. We'll start with what to stop, what to keep and what to test.",
  },
};

export const spandana: Specialist = {
  meta: {
    title: "Spandana Reddy | Instagram Growth Expert",
    description:
      "Meet Spandana Reddy, Instagram growth expert at 10xGrowth. Personal branding, content, community and strategy for founders and personal brands.",
    path: "/Spandana-Reddy",
  },
  name: "Spandana Reddy",
  firstName: "Spandana",
  title: "Instagram Growth Expert",
  photo: spandanaImage,
  bio: [
    "Spandana Reddy helps founders and personal brands tell better stories on Instagram.",
    "Spandana can manage your account for you, or help you build a content strategy that you run yourself.",
  ],
  expertise: [
    { title: "Personal Branding", icon: Heart, description: "A voice and visual identity that people recognise as yours." },
    { title: "Content Creation", icon: Camera, description: "Reels, posts and stories made to hold attention and start conversations." },
    { title: "Community Management", icon: Users, description: "Regular, real engagement that turns followers into a loyal audience." },
    { title: "Strategy & Audits", icon: TrendingUp, description: "A review of your profile, with a clear plan for what to improve and post next." },
  ],
  links: [{ label: "See Instagram Brand Story", href: "/services/instagram-brand-story" }],
  cta: {
    heading: "Ready to tell your brand story?",
    body: "Tell us who you want to reach on Instagram, and we'll plan the story from there.",
  },
};

export const lavanya: Specialist = {
  meta: {
    title: "Lavanya Pathak | Lead Accelerator, Brand & Design",
    description:
      "Meet Lavanya Pathak, Lead Accelerator for brand and design at 10xGrowth. Brand identity, packaging, campaigns, e-commerce and UI/UX design.",
    path: "/Lavanya-Pathak",
  },
  name: "Lavanya Pathak",
  firstName: "Lavanya",
  title: "Lead Accelerator, Brand & Design",
  tagline: "Brand identity, packaging, campaigns and websites, from first concept to final delivery.",
  photo: lavanyaImage,
  bio: [
    "Lavanya Pathak is a Lead Accelerator at 10xGrowth, and a multidisciplinary designer and strategist with more than 5 years of experience across branding, e-commerce and digital design, much of it with fashion, lifestyle and retail brands.",
    "Lavanya studied Textile Design at NIFT Bhopal and UI/UX at AND Academy, and is the founder and creative director of Spaceora Production. That mix means a design is planned for how it will be made and sold, as well as how it looks.",
  ],
  expertise: [
    { title: "Brand Identity & Strategy", icon: Palette, description: "Logos, visual identity and positioning, shaped by market trends and how your customers buy." },
    { title: "Packaging & Print", icon: Package, description: "Packaging, labels, brochures, books and event material, prepared for production." },
    { title: "E-commerce & UI/UX", icon: ShoppingCart, description: "Websites, online stores and apps, from user research and wireframes to the finished design, including Shopify and WordPress." },
    { title: "Campaigns & Social Media", icon: Camera, description: "Content planning, photoshoots, lookbooks, reels and ad creatives that keep one brand look everywhere." },
  ],
  projects: [
    { label: "Fashion", title: "Aamili, Dorabi and Neraya", description: "Branding, packaging, social media and e-commerce planning for three sub-brands, including the design and launch of the Neraya website." },
    { label: "Luxury lifestyle", title: "Perona", description: "Branding, packaging and seasonal campaigns for a textile and leather lifestyle brand, from set design to e-commerce visuals." },
    { label: "Government event", title: "Viksit Bharat, National Youth Festival", description: "Usability testing and improvements for the event app, plus participant kits, apparel and trophies, on a collaborative project." },
    { label: "Non-profit", title: "Samidha Foundation", description: "Logo, visual identity, brand guidelines and fundraising material for an NGO that supports girls' education." },
  ],
  links: [{ label: "See Story Studio", href: "/studio/story" }],
  cta: {
    heading: "Does your brand look the same everywhere your customers see it?",
    body: "Show us your brand as it is today, from the packaging to the website, and tell us where you want to take it.",
  },
};

export const ajay: Specialist = {
  meta: {
    title: "Ajay Sanghani | Founder and Lead Accelerator",
    description:
      "Meet Ajay Sanghani, founder of 10xGrowth and Lead Accelerator. He helps founders build growth systems and revenue strategy with the team they have.",
    path: "/Ajay-Sanghani",
  },
  name: "Ajay Sanghani",
  firstName: "Ajay",
  title: "Founder and Lead Accelerator",
  photo: ceoImage,
  linkedin: "https://www.linkedin.com/in/happyajay/",
  bio: [
    "Ajay Sanghani is the founder of 10xGrowth. He works hands-on with founders, startups and growth-stage companies to build the systems and habits that keep a good business growing.",
    "Over the past decade, Ajay has worked with founders across industries, from D2C brands and SaaS companies to professional services firms. He has helped them get past revenue plateaus, design their first repeatable way to market, and put in place the operating systems that let growth carry on without heroic effort.",
    "Every engagement starts by finding the real constraint on growth. Then Ajay builds the smallest complete system that removes it, together with your team. The goal is a new number on the scoreboard.",
  ],
  expertise: [
    { title: "Growth systems", icon: Settings, description: "Repeatable ways to win and keep customers, which keep working after a campaign ends." },
    { title: "Revenue strategy", icon: TrendingUp, description: "Finding the changes that would bring in the most revenue, and a playbook to make them happen every month." },
    { title: "Going to market", icon: Rocket, description: "Getting a product to the right customers sooner, and turning early sales into a steady pipeline." },
    { title: "Execution", icon: Compass, description: "Turning strategy into week-by-week work, with the right numbers and someone accountable for each." },
  ],
  links: [
    { label: "How Ajay builds growth systems", href: "/Ajay-Sanghani-Growth-Systems" },
    { label: "All of Ajay's offerings", href: "/ajay-offerings" },
  ],
  cta: {
    heading: "Does growth depend on you being in every meeting?",
    body: "Tell us where it stalls today. We'll look for the constraint with you, and for the person on your team who could own the fix.",
  },
};

export const david: Specialist = {
  meta: {
    title: "Prof. David Wittenberg | Chief Innovation Officer",
    description:
      "Meet Prof. David Wittenberg, Chief Innovation Officer at 10xGrowth, with over 50 years in Design Thinking, strategy, leadership and higher education.",
    path: "/David-Wittenberg",
  },
  name: "Prof. David Wittenberg",
  firstName: "David",
  title: "Chief Innovation Officer",
  photo: davidImage,
  linkedin: "https://www.linkedin.com/in/davidfwittenberg/",
  bio: [
    "Prof. David Wittenberg heads the Innovation Division at 10xGrowth. He has more than 50 years of experience across industries, working closely with founders, CXOs and leadership teams.",
    "David uses Design Thinking as a structured system for getting innovation done. It works especially well for strengthening large IT services organisations, turning research and AI investments into offerings that are ready for the market, and building solutions that stand out for global clients. His work also covers strategy, leadership development and entrepreneurship.",
    "Reliance Industries, Tata Sons, Aditya Birla Group, Accenture, Nestlé, SAP, Bharat Forge, Marico, Garware, Acuiti Labs and Shaadi.com have engaged him for strategic initiatives, management development and executive coaching.",
    "He began his career in the US, in marketing leadership, strategy consulting and innovation. After moving to India 18 years ago, he ran an innovation consultancy in Delhi and then taught as Professor of Entrepreneurial Innovation at a leading university in Mumbai, where he is based. He retired from the university in 2025 and joined 10xGrowth in January 2026.",
  ],
  expertise: [
    { title: "Innovation", icon: Lightbulb, video: "/David-Innovation.mp4", description: "Design Thinking as a structured way to turn insight into something people use." },
    { title: "Leadership", icon: Users, video: "/David-Leadership.mp4", description: "More than 50 years of work with founders, CXOs and leadership teams across industries." },
    { title: "Strategy", icon: Compass, video: "/David-Strategy.mp4", description: "Strategic initiatives and management development programmes for large organisations." },
    { title: "Higher education", icon: GraduationCap, video: "/David-Higher-Education.mp4", description: "Founder of University 4.0, which equips professors and administrators. Past professor of management at leading business schools, and a popular speaker at universities." },
  ],
  links: [
    { label: "How David works on innovation, strategy and leadership", href: "/David-Innovation-Strategy-Leadership" },
    { label: "Innovation and AI workshops, with prices", href: "/David-Workshop" },
    { label: "Work with universities and colleges", href: "/vertical/Higher-Education" },
    { label: "All of David's offerings", href: "/david-offerings" },
  ],
  cta: {
    heading: "What does your organisation need to do differently next year?",
    body: "Bring the question to a free Discovery Meet. David starts with the people who will have to make it work.",
  },
};

export const karan: Specialist = {
  meta: {
    title: "Karan Grover | Zoho and WhatsApp Automation",
    description:
      "Meet Karan Grover, Zoho and WhatsApp specialist at 10xGrowth. Zoho CRM, Zoho One and the WhatsApp Business API, set up so your own team can run them.",
    path: "/Karan-Grover",
  },
  name: "Karan Grover",
  firstName: "Karan",
  title: "Zoho and WhatsApp automation expert",
  photo: karanImage,
  linkedin: "https://www.linkedin.com/in/karangrover04/",
  bio: [
    "Karan Grover is 10xGrowth's in-house Zoho and WhatsApp Business specialist. He sets up the full Zoho range, from Zoho CRM and Zoho One to Books, Campaigns, Desk and Analytics, so a business can replace scattered tools with one connected system.",
    "On WhatsApp, Karan builds broadcast campaigns, follow-up sequences, bots that qualify leads or answer support questions, and transactional messages, all through the official WhatsApp Business API.",
    "He works closely with founders, operations leads and sales heads to understand how the business runs, then designs a system that fits. The goal is a setup your team can own and extend without calling a consultant for every change.",
  ],
  expertise: [
    { title: "Zoho CRM", icon: Database, description: "Pipeline design, custom modules, automation, lead scoring and live dashboards that keep the sales team focused on closing." },
    { title: "Zoho One", icon: Wrench, description: "Books, Campaigns, Desk, Projects, Analytics and more, connected so the whole business runs on one platform." },
    { title: "WhatsApp automation", icon: MessageCircle, description: "Business API setup, lead follow-up, broadcasts, support bots and transactional notifications." },
    { title: "Customer engagement", icon: Users, description: "Messages across channels that keep customers active, from the first enquiry to the repeat order." },
  ],
  links: [
    { label: "How Karan sets up Zoho and WhatsApp", href: "/Karan-Zoho-Whatsapp" },
    { label: "All of Karan's offerings", href: "/karan-offerings" },
  ],
  cta: {
    heading: "Is your business running on WhatsApp groups and spreadsheets?",
    body: "Show us how it works today. We'll map what should move into a system, and what your team can keep doing its own way.",
  },
};

export const arnab: Specialist = {
  meta: {
    title: "Arnab Som | AI Forward Deployed Engineer",
    description:
      "Meet Arnab Som, AI Forward Deployed Engineer at 10xGrowth. AI assistants, voice and WhatsApp automation, B2B portals and cloud, from first scope to live product.",
    path: "/Arnab-Som",
  },
  name: "Arnab Som",
  firstName: "Arnab",
  title: "AI Forward Deployed Engineer",
  tagline: "AI assistants, automation and business apps, from first scope to launch and support.",
  photo: arnabImage,
  bio: [
    "Arnab Som turns ideas, and the processes that eat up a team's time, into software that works. As a Forward Deployed Engineer, Arnab works directly with the people who will use the product, from the first scope to launch and support.",
    "Arnab started as a freelance developer, has spent more than 4.5 years building web and mobile products with 20+ live deployments, and is the founder of CrispStack Digital, a software studio in Kolkata.",
  ],
  expertise: [
    { title: "AI assistants and search", icon: Bot, description: "AI assistants and agents, knowledge-base search (RAG) and document OCR that take repeat work off the team." },
    { title: "Voice and WhatsApp automation", icon: PhoneCall, description: "Outbound AI calling, WhatsApp automation and connected workflows, with transcripts saved for later review." },
    { title: "Portals, apps and dashboards", icon: LayoutDashboard, description: "Web and mobile apps, B2B ordering portals, CRMs and admin dashboards, with the right view for each role." },
    { title: "Cloud, integration and care", icon: Cloud, description: "Cloud setup and migration, API and payment integrations, database design, performance tuning and support after launch." },
  ],
  projects: [
    { label: "Financial services", title: "AI assistant and CRM in one portal", description: "Emails, meeting transcripts and voice uploads in one place, with speech-to-text and meeting summaries." },
    { label: "Financial services", title: "AI outbound calling", description: "A system that calls customers, stores every transcript and gives staff a login-protected dashboard." },
    { label: "Wholesale grocery", title: "B2B grocery portal", description: "Admin and wholesaler panels are live, with field-manager roles built in. The retailer storefront is in progress." },
    { label: "Real estate", title: "Listings and lead desk", description: "A public listings site with filters, plus an admin panel to approve properties and track leads." },
  ],
  projectsNote: "Built through CrispStack Digital. Client names stay private.",
  links: [{ label: "See what AI agents can do", href: "/ai-agents" }],
  whatsappHref: `https://wa.me/${CONTACT_PHONE_HREF.replace("tel:+", "")}?text=${encodeURIComponent(
    "Hi 10xGrowth, I'd like to talk to Arnab Som.",
  )}`,
  cta: {
    heading: "Have an idea, or a process that slows your team down?",
    body: "You talk to the person building your product, know what you get at each milestone, and have support after launch.",
  },
};
