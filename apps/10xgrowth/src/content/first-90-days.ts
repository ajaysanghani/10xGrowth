import type { GapId } from "./home";
import type { PageMeta } from "./types";

// The planner began as three tools on the multicolor-redesign branch: a business
// analyzer, a 90-day roadmap and a proposal outline. Here they are one page,
// and every month says what the client's own team does and what we do.

export const planMeta: PageMeta = {
  title: "Plan Your First 90 Days, Month by Month | 10xGrowth",
  description:
    "Pick what your team is short of and get a 90-day plan: what your people do, what we do, and how you'd know it's working. Free, with no sign-up.",
  path: "/first-90-days",
};

export const planHero = {
  h1: ["Your first 90 days,", "on one page"],
  sub: "Pick what your team is short of. The plan shows who does what each month: your people first, and ours beside them.",
  button: "Make the plan",
};

export const planTool = {
  gapsHeading: "What is your team short of?",
  gapsHint: "Pick up to three.",
  orgHeading: "What kind of organisation are you?",
  goalHeading: "What would you most like to see after 90 days?",
  most: 3,
  empty: "Pick at least one gap and the plan appears here.",
  note: "This is a starting point, put together in your browser from your answers. The real plan comes out of a Growth Sprint with your own people in the room.",
};

/** The three months. The kolam goes the same way: look at the dots, draw, then keep it fresh. */
export const planMonths = [
  { days: "Days 1 to 30", title: "Look closely" },
  { days: "Days 31 to 60", title: "Build and try" },
  { days: "Days 61 to 90", title: "Run and improve" },
] as const;

export interface GapPlan {
  /** Who from 10xGrowth would most likely join. */
  who: string;
  /** One pair per month: the client's team, then us. */
  months: [team: string, us: string][];
  /** How the client can tell the gap is closing. */
  sign: string;
}

export const gapPlans: Record<GapId, GapPlan> = {
  direction: {
    who: "Ajay Sanghani or David Wittenberg",
    months: [
      ["Share the numbers, and what people see every day", "Ask the awkward questions and map where growth is stuck"],
      ["Choose three priorities, and pause the rest", "Write a one-page strategy with milestones for the quarter and the year"],
      ["Run a monthly review", "Sit in on the reviews and update the plan as the market moves"],
    ],
    sign: "Anyone on the team can name the three priorities.",
  },
  offer: {
    who: "Ajay Sanghani or David Wittenberg",
    months: [
      ["Introduce us to a few of your customers", "Talk to them and rank their problems"],
      ["Pick one problem and one audience", "Shape the offer and build a small version of it"],
      ["Sell the small version to real buyers", "Write down what they say, then adjust the offer"],
    ],
    sign: "Real buyers have said yes, or told you why not.",
  },
  brand: {
    who: "Lavanya Pathak and Spandana Reddy",
    months: [
      ["Bring the facts, people and pictures only you have", "Find the one story to be known for, and write the voice guide"],
      ["Say yes or no quickly", "Design the look and set up a content calendar"],
      ["Reply to people and join in", "Publish every week and review what people respond to"],
    ],
    sign: "Your website, social media and sales deck say the same thing.",
  },
  leads: {
    who: "Parth Shah",
    months: [
      ["Open up your ad accounts and past results", "Audit them and find where leads come from today"],
      ["Answer every enquiry the same day", "Test several campaigns on small budgets"],
      ["Tell us which leads became customers", "Move money to what works and stop the rest"],
    ],
    sign: "You know what it costs to win one customer.",
  },
  crm: {
    who: "Santosh Pawaskar",
    months: [
      ["Show us how a sale moves from enquiry to invoice", "Map it, choose the Zoho apps and clean the data"],
      ["Try it with one group first", "Set up CRM and accounts, and move the data in"],
      ["Stop using the old spreadsheet", "Train each role and fix whatever gets in the way"],
    ],
    sign: "Sales and accounts see the same customer record.",
  },
  whatsapp: {
    who: "Karan Grover",
    months: [
      ["List the questions customers ask most", "Set up the official API and prepare the first templates"],
      ["Answer from one shared inbox", "Build the replies and follow-ups, linked to your CRM"],
      ["Decide what a person should always answer", "Run the first campaigns, to people who agreed to hear from you"],
    ],
    sign: "Every chat gets a reply, and has an owner.",
  },
  time: {
    who: "Arnab Som",
    months: [
      ["Pick one task that repeats every day", "Sit with the person who does it and write down each step"],
      ["Keep doing the task beside the agent", "Build the agent and compare its results with yours"],
      ["Approve its work, then decide what it may do alone", "Go live with a log, and hand over the instructions"],
    ],
    sign: "The task runs without eating the day, with one of your people in charge.",
  },
  projects: {
    who: "Karan Grover and Arnab Som",
    months: [
      ["Choose one team and a few live projects", "Set up boards and timesheets that match how they work"],
      ["Fill in time every day", "Remove whatever makes that slow"],
      ["Plan the week from the capacity view", "Bring in the other teams, one at a time"],
    ],
    sign: "You can say today which projects are running over.",
  },
  cloud: {
    who: "Arnab Som and Karan Grover",
    months: [
      ["List your applications, and who may see which data", "Work out the size, the cost and where it should run"],
      ["Test one application in its new home", "Move it across, with a way back if something goes wrong"],
      ["Decide what moves next", "Move the rest in stages, or tell you to stay where you are"],
    ],
    sign: "You know what it costs to run, and where your data lives.",
  },
};

/** How to pace the plan for each kind of organisation. */
export const planOrgs = [
  { id: "startup", name: "Startup", a: "a startup", tip: "Take one gap at a time. Your attention is the scarcest thing you have." },
  { id: "sme", name: "SME", a: "an SME", tip: "Start with one team or one product line, then spread what works." },
  { id: "enterprise", name: "Enterprise", a: "an enterprise", tip: "Start with one department that wants it, so approvals stay short." },
  { id: "nonprofit", name: "Non-profit", a: "a non-profit", tip: "End each month with something you can show a funder." },
  { id: "incubator", name: "Incubator", a: "an incubator", tip: "Run it with a few ventures first, then offer it to the whole cohort." },
] as const;

export const planGoals = [
  { id: "sales", name: "Steadier sales", check: "Qualified enquiries and closed sales, month by month." },
  { id: "margin", name: "Better margins", check: "The margin on each product or project, and the hours behind it." },
  { id: "market", name: "A new market", check: "The first paying customers there, and what it took to win them." },
  { id: "name", name: "A name people know", check: "How many people come to you by name or through a referral." },
  { id: "hours", name: "Less manual work", check: "Hours of repeat work in a week, before and after." },
] as const;

export const planForm = {
  heading: "Talk it through with us",
  body: "Send the plan with your details. We'll go through it in a free Discovery Meet, and tell you what we'd change.",
  question: "What should we know before we talk?",
  /** Notion "Type" of enquiries sent from this page. */
  subject: "90-day plan",
};
