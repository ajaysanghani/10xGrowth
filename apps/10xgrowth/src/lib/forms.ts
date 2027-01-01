import { z } from "zod";

// Shared by the client forms and the API routes that forward submissions to Notion.

const shortText = z.string().trim().max(300);

// How the visitor reached the site this session (see lib/lead-source.ts).
// Sent automatically with every form; never shown to the visitor.
export const leadSourceSchema = z.object({
  landingPage: shortText.optional(),
  referrer: shortText.optional(),
  pagesViewed: z.array(shortText).max(10).optional(),
  utm: z
    .object({
      utm_source: shortText.optional(),
      utm_medium: shortText.optional(),
      utm_campaign: shortText.optional(),
      utm_term: shortText.optional(),
      utm_content: shortText.optional(),
    })
    .optional(),
});

export const ORG_TYPES = ["Startup", "SME", "Enterprise", "Non-profit", "Incubator"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please tell us your name"),
  email: z.string().trim().email("Please enter a valid email"),
  phone: z.string().trim().optional(),
  subject: z.string().trim().optional(),
  organisation: z.string().trim().max(200).optional(),
  orgType: z.enum(ORG_TYPES).optional(),
  message: z.string().trim().optional(),
  source: leadSourceSchema.optional(),
});

// The Discovery Meet form on the home page asks for the organisation and its type.
export const discoveryMeetSchema = contactSchema.extend({
  organisation: z.string().trim().min(1, "Please tell us your organisation").max(200),
  orgType: z.enum(ORG_TYPES, { errorMap: () => ({ message: "Please choose a type" }) }),
  message: z.string().trim().min(1, "Please tell us what you need"),
});

// The Join page. Sent as a contact with `subject: "Join: <role>"`, see formatJoin().
export const joinSchema = contactSchema.extend({
  role: z.string().min(1, "Please choose one"),
  city: z.string().trim().min(1, "Please tell us your city and country").max(200),
  link: z.string().trim().max(500).optional(),
  message: z.string().trim().min(1, "Please tell us a little about what you do"),
});

export const WEBINAR_ROLES = [
  "Founder or CEO",
  "CXO or business head",
  "Marketing or brand leader",
  "Product or innovation leader",
  "Operations, finance or people leader",
  "Consultant or adviser",
  "Other",
] as const;

export const ANNUAL_REVENUES = [
  "Below ₹1 crore",
  "₹1 crore to ₹10 crore",
  "₹10 crore to ₹50 crore",
  "₹50 crore to ₹250 crore",
  "Above ₹250 crore",
  "Prefer not to say",
] as const;

export const TEAM_SIZES = ["1 to 10", "11 to 50", "51 to 200", "201 to 1,000", "More than 1,000"] as const;

export const WEBINAR_CHANNELS = ["WhatsApp", "LinkedIn", "Instagram", "Email", "Friend or colleague", "Search", "Other"] as const;

const choice = z.string().min(1, "Please choose one");

// The webinar pages. Sent as a contact with `subject: "Webinar: <name>"`, see formatWebinar().
export const webinarSchema = contactSchema.extend({
  sessions: z.array(z.string()).min(1, "Please choose at least one session"),
  role: choice,
  organisation: z.string().trim().min(1, "Please tell us your organisation").max(200),
  city: z.string().trim().min(1, "Please tell us your city").max(200),
  revenue: choice,
  teamSize: choice,
  businessGoal: z.string().trim().min(1, "Please tell us a little about your plans").max(2000),
  careerGoal: z.string().trim().max(2000).optional(),
  message: z.string().trim().max(2000).optional(),
  channel: z.string().optional(),
});

// The Element 31 page. Karan calls back, so a phone number is needed there.
export const applianceSchema = contactSchema.extend({
  organisation: z.string().trim().min(1, "Which organisation are you with?").max(200),
  role: z.string().trim().max(200).optional(),
  phone: z.string().trim().min(7, "A phone number helps Karan reach you"),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email"),
  source: leadSourceSchema.optional(),
});

export type LeadSource = z.infer<typeof leadSourceSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type DiscoveryMeetInput = z.infer<typeof discoveryMeetSchema>;
export type JoinInput = z.infer<typeof joinSchema>;
export type WebinarInput = z.infer<typeof webinarSchema>;
export type ApplianceInput = z.infer<typeof applianceSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;

/** Plain-text summary of a lead's source, appended to the Notion "Message" field. */
export function formatLeadSource(source: LeadSource | undefined): string | undefined {
  if (!source) return undefined;

  const lines: string[] = [];
  if (source.pagesViewed?.length) lines.push(`Pages this visit: ${source.pagesViewed.join(" → ")}`);
  if (source.landingPage) lines.push(`Landing page: ${source.landingPage}`);
  lines.push(`Referrer: ${source.referrer || "direct / none"}`);

  const utm = Object.entries(source.utm ?? {}).filter(([, value]) => value);
  if (utm.length) lines.push(`Campaign: ${utm.map(([key, value]) => `${key}=${value}`).join(", ")}`);

  return ["— Lead source —", ...lines].join("\n");
}

/** Organisation details as plain text, prepended to the Notion "Message" field. */
export function formatOrganisation(input: Pick<ContactInput, "organisation" | "orgType">): string | undefined {
  const lines: string[] = [];
  if (input.organisation) lines.push(`Organisation: ${input.organisation}`);
  if (input.orgType) lines.push(`Organisation type: ${input.orgType}`);
  return lines.length ? lines.join("\n") : undefined;
}

/** A Join form as a contact: the role becomes the Notion "Type", the rest goes in the "Message". */
export function formatJoin({ role, city, link, message, ...person }: JoinInput): ContactInput {
  const details = [`City and country: ${city}`, link ? `Link: ${link}` : undefined].filter(Boolean).join("\n");
  return { ...person, subject: `Join: ${role}`, message: `${details}\n\n${message}` };
}

/** A webinar registration as a contact: `webinar` becomes the Notion "Type", the answers go in the "Message". */
export function formatWebinar(
  { sessions, role, city, revenue, teamSize, businessGoal, careerGoal, channel, message, ...person }: WebinarInput,
  webinar: string,
): ContactInput {
  const facts = [
    `Role: ${role}`,
    `City: ${city}`,
    `Annual revenue: ${revenue}`,
    `Employees: ${teamSize}`,
    channel ? `Heard about it from: ${channel}` : undefined,
  ];
  const parts = [
    `Sessions:\n${sessions.map((s) => `- ${s}`).join("\n")}`,
    facts.filter(Boolean).join("\n"),
    `Business goal: ${businessGoal}`,
    careerGoal ? `Career goal: ${careerGoal}` : undefined,
    message ? `Question for the presenter: ${message}` : undefined,
  ];
  return { ...person, subject: `Webinar: ${webinar}`, message: parts.filter(Boolean).join("\n\n") };
}

/** Joins the visitor's message and the source summary, skipping empty parts. */
export function withLeadSource(message: string | undefined, source: LeadSource | undefined) {
  const text = [message, formatLeadSource(source)].filter(Boolean).join("\n\n");
  return text || undefined;
}
