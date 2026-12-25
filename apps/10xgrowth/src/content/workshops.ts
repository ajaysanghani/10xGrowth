import type { PageMeta } from "./types";

// Prices and formats are David's own. Check with him before changing a number.

export interface WorkshopFormat {
  name: string;
  why: string;
  who: string;
  duration: string;
  price: string;
}

export const workshopsMeta: PageMeta = {
  title: "Innovation and AI Workshops with Prices | Prof. David Wittenberg",
  description:
    "Design Thinking projects, AI leadership workshops and keynotes by Prof. David Wittenberg of 10xGrowth. Formats from one hour to 13 weeks, with prices.",
  path: "/David-Workshop",
};

export const workshopsHero = {
  h1: "Innovation and AI workshops for your leaders",
  sub: "Practical workshops, projects and keynotes in Design Thinking and AI leadership, led by Prof. David Wittenberg. Your own people do the work, so the skill stays with them.",
};

export const workshopsContext = {
  heading: "Your leaders are asking about AI. Are you ready?",
  intro: "Most leaders don't know where to start with innovation and new technology. Four needs come up again and again:",
  items: [
    "Leaders want to sound well informed when they talk about AI.",
    "Teams want to use AI to improve their own productivity.",
    "Organisations need to apply AI to improve business outcomes.",
    "Everyone needs a repeatable system for consistent innovation.",
  ],
  quote:
    "The best system for consistent, profitable innovation is Design Thinking: a five-step, human-centered process that produces solutions that add value.",
};

export const workshopTracks: { id: string; name: string; line: string; points: string[]; intro: string; formats: WorkshopFormat[] }[] = [
  {
    id: "innovation",
    name: "Design Thinking and innovation",
    line: "A five-step, human-centred process that produces solutions people adopt. A project starts with a goal you can measure, and typically runs 6 to 13 weeks with 6 to 20 team members.",
    points: [
      "Fact-based, repeatable and human-centred",
      "Finds high-value insights before anyone suggests ideas",
      "Produces solutions that are meaningful, viable and accepted",
      "About 200 working hours per project",
    ],
    intro: "Choose by how ready your organisation is, and by your time and budget.",
    formats: [
      { name: "Design Thinking project", why: "Create solutions that improve the bottom line", who: "6 to 20 employees, led by 1 or 2 consultants", duration: "6 to 13 weeks", price: "₹15 lakhs to ₹1.5 crore" },
      { name: "Workshop: Design Thinking tools and techniques", why: "Get to know Design Thinking", who: "Up to 36 employees", duration: "½ day to 3 days", price: "₹50,000 to ₹3.5 lakhs" },
      { name: "Workshop: building a culture of innovation", why: "Develop the organisation so innovation can happen", who: "Up to 24 leaders", duration: "½ day to 2 days", price: "₹50,000 to ₹2.5 lakhs" },
      { name: "Short programme", why: "Introduce Design Thinking", who: "Up to 36 employees", duration: "2 to 3 hours", price: "As per capacity to pay" },
      { name: "Keynote", why: "Build excitement about innovation", who: "Any number", duration: "Up to 1 hour", price: "As per size of audience" },
    ],
  },
  {
    id: "ai-leadership",
    name: "AI leadership",
    line: "A leadership programme that builds awareness, shifts attitudes and finds business opportunities for AI, so leaders can guide their teams with confidence.",
    points: [
      "Build awareness of AI, and comfort with it",
      "Find real business opportunities for AI",
      "Prepare leaders to lead digital transformation",
      "No deep technical background needed",
    ],
    intro: "Built for leaders who have to guide an organisation through AI. It isn't technical training.",
    formats: [
      { name: "AI opportunity project", why: "Identify business opportunities for AI", who: "3 to 6 employees, led by 1 consultant", duration: "4 to 8 weeks", price: "₹10 to ₹20 lakhs" },
      { name: "Workshop: leading an AI-enabled organisation", why: "Prepare to lead digital transformation", who: "Up to 24 leaders", duration: "½ day to 2 days", price: "₹50,000 to ₹2.5 lakhs" },
      { name: "Workshop: digital readiness", why: "Get familiar and comfortable with AI", who: "Up to 36 employees", duration: "½ day to 2 days", price: "₹50,000 to ₹2.5 lakhs" },
      { name: "Short programme", why: "Introduce AI", who: "Up to 36 employees", duration: "2 to 3 hours", price: "As per capacity to pay" },
      { name: "Keynote", why: "Build excitement about AI", who: "Any number", duration: "Up to 1 hour", price: "As per size of audience" },
    ],
  },
];

export const workshopsLead = {
  heading: "Who leads it",
  items: [
    "50 years of hands-on consulting, training and executive coaching",
    "Former CEO of an innovation consultancy and professor of innovation",
    "Author of The Executive's Guide to Innovation",
    "Applied Design Thinking to challenges worth hundreds to thousands of crores",
  ],
  quote: "Innovation succeeds when insight comes before ideas.",
};

export const workshopsForYou = {
  heading: "Is this for you?",
  items: [
    "You lead a team of managers or senior employees.",
    "You want a repeatable innovation process.",
    "You want your leaders ready for AI without a technical bootcamp.",
    "You need results as well as awareness.",
    "Budget matters, and you want to see prices up front.",
  ],
  email: "david@10xGrowth.com",
  phone: { display: "+91 70452 45483", href: "tel:+917045245483" },
};

export const workshopsCta = {
  heading: "Which format fits your team?",
  body: "Tell us who would be in the room and what you'd like to change. We'll suggest a format and a date.",
};
