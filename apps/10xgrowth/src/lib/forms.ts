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

export const ORG_TYPES = ["Startup", "SME", "Non-profit", "Incubator"] as const;
// Partner pages also offer "Enterprise".
export const PARTNER_ORG_TYPES = [...ORG_TYPES, "Enterprise"] as const;
export type OrgType = (typeof PARTNER_ORG_TYPES)[number];

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please tell us your name"),
  email: z.string().trim().email("Please enter a valid email"),
  phone: z.string().trim().optional(),
  subject: z.string().trim().optional(),
  organisation: z.string().trim().max(200).optional(),
  orgType: z.enum(PARTNER_ORG_TYPES).optional(),
  message: z.string().trim().optional(),
  source: leadSourceSchema.optional(),
});

// The Discovery Meet form on the home page asks for the organisation and its type.
export const discoveryMeetSchema = contactSchema.extend({
  organisation: z.string().trim().min(1, "Please tell us your organisation").max(200),
  orgType: z.enum(PARTNER_ORG_TYPES, { errorMap: () => ({ message: "Please choose a type" }) }),
  message: z.string().trim().min(1, "Please tell us what you need"),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email"),
  source: leadSourceSchema.optional(),
});

export type LeadSource = z.infer<typeof leadSourceSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type DiscoveryMeetInput = z.infer<typeof discoveryMeetSchema>;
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

/** Joins the visitor's message and the source summary, skipping empty parts. */
export function withLeadSource(message: string | undefined, source: LeadSource | undefined) {
  const text = [message, formatLeadSource(source)].filter(Boolean).join("\n\n");
  return text || undefined;
}
