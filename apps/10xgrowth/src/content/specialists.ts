import type { StaticImageData } from "next/image";
import {
  BarChart3, Camera, Database, Heart, LayoutDashboard, MousePointerClick, Package, Palette, PenTool, Search, ShoppingCart,
  TrendingUp, Users, Workflow, type LucideIcon,
} from "lucide-react";
import type { LinkItem, PageMeta } from "./types";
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
  expertise: { title: string; icon: LucideIcon; description: string }[];
  work?: { label: string; title: string; description: string; link: LinkItem };
  projects?: { label: string; title: string; description: string }[];
  service: LinkItem;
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
    link: { label: "Read the case study →", href: "/case-studies/aic-anushakti" },
  },
  service: { label: "See our Zoho services →", href: "/services/zoho-business-operating-system" },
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
  service: { label: "See our performance marketing services →", href: "/services/performance-marketing" },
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
  service: { label: "See Instagram Brand Story →", href: "/services/instagram-brand-story" },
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
  service: { label: "See Story Studio →", href: "/studio/story" },
  cta: {
    heading: "Does your brand look the same everywhere your customers see it?",
    body: "Show us your brand as it is today, from the packaging to the website, and tell us where you want to take it.",
  },
};
