import type { FitPair, PageMeta, Step, Studio } from "./types";
import { growthSprintTag } from "./shared";

export interface StudioPageContent {
  meta: PageMeta;
  intro: string;
  fit: FitPair[];
  deliverables: string[];
  sprint: string;
  quarter: string;
  engine: string[];
}

export const studioPages: Record<Studio["slug"], StudioPageContent> = {
  vision: {
    meta: {
      title: "Vision Studio: Strategy and Milestones | Studio on Demand",
      description:
        "A thinking partner for your leaders on plans, strategy, milestones and the problems worth solving. Start with a free Discovery Meet.",
      path: "/studio/vision",
    },
    intro: "A thinking partner who stays with your leaders, so the plan keeps up with the business.",
    fit: [
      { bring: "The ambition, the numbers and the final say", add: "A thinking partner who asks the awkward questions" },
      { bring: "What your people see every day", add: "Research on the market, and a plan that fits on one page" },
    ],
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
      title: "Product Studio: Offers Built on Real Problems | Studio on Demand",
      description:
        "Specific offerings for specific audiences, built from real problems through research, design thinking and MVPs. Start with a free Discovery Meet.",
      path: "/studio/product",
    },
    intro: "Offers that start from a real customer problem.",
    fit: [
      { bring: "What you know about your customers", add: "Research and design thinking to find the problem worth solving" },
      { bring: "The people who make and deliver it", add: "A small version, tested with real buyers before you build the rest" },
    ],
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
      title: "Story Studio: Brand, Content and Visuals | Studio on Demand",
      description:
        "Brand, content and design across web, social and video, made with your own people. Start with a free Discovery Meet.",
      path: "/studio/story",
    },
    intro: "The reason people should care, told the same way everywhere you show up.",
    fit: [
      { bring: "The facts, the people and the pictures only you have", add: "A clear voice, design and video" },
      { bring: "Someone to say yes or no", add: "A calendar, and the weekly work of keeping it going" },
    ],
    deliverables: [
      "A brand voice and messaging guide.",
      "A content calendar across web, social and video.",
      "Visual assets your team can reuse.",
    ],
    sprint: "Two hours to find the one story you want to be known for and the channels that will carry it.",
    quarter: "Plans, writing, design and video, published and measured every week with your team.",
    engine: ["Content and visuals", "Central Memory", "Tech and AI"],
  },
  revenue: {
    meta: {
      title: "Revenue Studio: Campaigns and Sales | Studio on Demand",
      description:
        "Campaigns, sales, WhatsApp, performance marketing and partnerships, built into a pipeline you can measure. Start with a free Discovery Meet.",
      path: "/studio/revenue",
    },
    intro: "Where the plan, the offer and the story turn into money you can count.",
    fit: [
      { bring: "The offer and the relationships", add: "Campaigns that bring in the right people" },
      { bring: "Your sales team", add: "Follow-ups that go out on time, and a pipeline everyone can read" },
    ],
    deliverables: [
      "Campaigns across WhatsApp, search and social.",
      "A sales process with clear stages and follow-ups.",
      "A pipeline dashboard you can check every week.",
    ],
    sprint: "Two hours to map where leads come from today and the one campaign worth running next.",
    quarter: "Campaigns live, a sales process your team follows and a weekly pipeline review with your Lead Accelerator.",
    engine: ["Data", "Process", "Operations and automation"],
  },
};

export function studioPageSteps(page: StudioPageContent): Step[] {
  return [
    { title: "Discovery Meet", tag: "Free", line: "We ask what your team does well and where it's stretched." },
    { title: "Growth Sprint", tag: growthSprintTag, line: page.sprint },
    { title: "Quarterly Project", tag: "3 months minimum", line: page.quarter },
  ];
}
