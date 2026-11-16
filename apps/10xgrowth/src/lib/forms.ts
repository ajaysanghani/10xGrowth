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

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please tell us your name"),
  email: z.string().trim().email("Please enter a valid email"),
  phone: z.string().trim().optional(),
  subject: z.string().trim().optional(),
  message: z.string().trim().optional(),
  source: leadSourceSchema.optional(),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email"),
  source: leadSourceSchema.optional(),
});

export type LeadSource = z.infer<typeof leadSourceSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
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

/** Joins the visitor's message and the source summary, skipping empty parts. */
export function withLeadSource(message: string | undefined, source: LeadSource | undefined) {
  const text = [message, formatLeadSource(source)].filter(Boolean).join("\n\n");
  return text || undefined;
}
