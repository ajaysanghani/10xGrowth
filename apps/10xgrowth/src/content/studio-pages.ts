import type { PageMeta, Step, Studio } from "./types";
import { growthSprintTag } from "./shared";

export interface StudioPageContent {
  meta: PageMeta;
  intro: string;
  deliverables: string[];
  sprint: string;
  quarter: string;
  engine: string[];
}

// Copy drafted from the brief's studio descriptions; review before launch.
export const studioPages: Record<Studio["slug"], StudioPageContent> = {
  vision: {
    meta: {
      title: "Vision Studio: Strategy and Milestones | 10xGrowth Studio",
      description:
        "An ongoing thinking partner for your plans, strategy, milestones and the problems worth solving. Led by one Lead Accelerator. Start with a free Discovery Meet.",
      path: "/studio/vision",
    },
    intro: "Leadership Vision. A thinking partner who stays with you, so the plan keeps up with the business.",
    deliverables: [
      "A one-page strategy the whole team can read.",
      "Milestones for the next quarter and the next year.",
      "A shortlist of problems worth solving, and for whom.",
    ],
    sprint: "Two hours to agree where you are going and the three priorities that matter most next quarter.",
    quarter: "A living strategy and milestone map, reviewed with you every month and updated as the market moves.",
    engine: ["Central Memory", "Research", "Data"],
  },
  product: {
    meta: {
      title: "Product Studio: Offers Built on Real Problems | 10xGrowth Studio",
      description:
        "Specific offerings for specific audiences, built from real problems through research, design thinking and MVPs. Start with a free Discovery Meet.",
      path: "/studio/product",
    },
    intro: "Customer Product. Offers that start from a real customer problem, not from a feature list.",
    deliverables: [
      "Customer problems ranked by how much they matter.",
      "Offers shaped for specific audiences.",
      "An MVP or pilot tested with real customers.",
    ],
    sprint: "Two hours to pick the audience and the problem, and sketch the offer you will test first.",
    quarter: "Research, design thinking and an MVP in the market, with what customers said written into your Central Memory.",
    engine: ["Research", "Data", "Tech and AI"],
  },
  story: {
    meta: {
      title: "Story Studio: Brand, Content and Visuals | 10xGrowth Studio",
      description:
        "Brand, content and visual communication across web, social and video. One brand voice and a steady content engine. Start with a free Discovery Meet.",
      path: "/studio/story",
    },
    intro: "The reason people should care, told the same way everywhere you show up.",
    deliverables: [
      "A brand voice and messaging guide.",
      "A content calendar across web, social and video.",
      "Visual assets your team can reuse.",
    ],
    sprint: "Two hours to find the one story you want to be known for and the channels that will carry it.",
    quarter: "A steady content engine: plans, writing, design and video, published and measured every week.",
    engine: ["Content and Visual production", "Central Memory", "Tech and AI"],
  },
  revenue: {
    meta: {
      title: "Revenue Studio: Campaigns, Sales and Partnerships | 10xGrowth Studio",
      description:
        "Campaigns, sales, WhatsApp, performance marketing and partnerships, built into a pipeline you can measure. Start with a free Discovery Meet.",
      path: "/studio/revenue",
    },
    intro: "Where the plan, the offer and the story turn into money you can count.",
    deliverables: [
      "Campaigns across WhatsApp, search and social.",
      "A sales process with clear stages and follow-ups.",
      "A pipeline dashboard you can check every week.",
    ],
    sprint: "Two hours to map where leads come from today and the one campaign worth running next.",
    quarter: "Campaigns live, a sales process in place and a weekly pipeline review with your Lead Accelerator.",
    engine: ["Data", "Process", "Operations (delivery and automation)"],
  },
};

export function studioPageSteps(page: StudioPageContent): Step[] {
  return [
    { title: "Discovery Meet", tag: "Free", line: "One or more conversations to understand where you are and where you want to go." },
    { title: "Growth Sprint", tag: growthSprintTag, line: page.sprint },
    { title: "Quarterly Project", tag: "3 months minimum", line: page.quarter },
  ];
}
