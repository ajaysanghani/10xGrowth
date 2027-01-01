import type { MetadataRoute } from "next";

type Entry = [path: string, changeFrequency: "weekly" | "monthly" | "yearly", priority: number];

// Every public, indexable page. /our-vision is intentionally left out
// (disallowed in robots.ts), as are redirect-only routes like
// /services/continuous-innovation-framework. Add new pages here when you
// create them.
const pages: Entry[] = [
  ["", "weekly", 1],

  // What we add
  ["/experts", "weekly", 0.9],
  ["/systems", "weekly", 0.9],
  ["/ai-agents", "weekly", 0.9],
  ["/studio", "weekly", 0.9],
  ["/studio/vision", "monthly", 0.8],
  ["/studio/product", "monthly", 0.8],
  ["/studio/story", "monthly", 0.8],
  ["/studio/revenue", "monthly", 0.8],

  // Company
  ["/first-90-days", "monthly", 0.9],
  ["/join", "weekly", 0.9],
  ["/about", "monthly", 0.8],
  ["/ecosystem", "monthly", 0.6],

  // Webinars
  ["/webinar", "weekly", 0.9],
  ["/webinar/innovation-with-David-Wed-20-Jan-2027", "weekly", 0.8],
  ["/webinar/branding-with-Lavanya-Thu-21-Jan-2027", "weekly", 0.8],

  // People
  ["/David-Wittenberg", "monthly", 0.8],
  ["/david-offerings", "monthly", 0.8],
  ["/David-Innovation-Strategy-Leadership", "monthly", 0.8],
  ["/David-Workshop", "monthly", 0.8],
  ["/Ajay-Sanghani", "monthly", 0.8],
  ["/ajay-offerings", "monthly", 0.8],
  ["/Ajay-Sanghani-Growth-Systems", "monthly", 0.8],
  ["/Karan-Grover", "monthly", 0.8],
  ["/karan-offerings", "monthly", 0.8],
  ["/Karan-Zoho-Whatsapp", "monthly", 0.8],
  ["/Arnab-Som", "monthly", 0.8],
  ["/Santosh-Pawaskar", "monthly", 0.8],
  ["/Parth-Shah", "monthly", 0.8],
  ["/Spandana-Reddy", "monthly", 0.8],
  ["/Lavanya-Pathak", "monthly", 0.8],

  // Case studies
  ["/case-studies/aic-anushakti", "monthly", 0.8],

  // Partners
  ["/partner/zoho", "monthly", 0.8],
  ["/partner/yotta", "monthly", 0.8],
  ["/partner/aisensy", "monthly", 0.8],
  ["/partner/teamtrace", "monthly", 0.8],
  ["/e31-czar-secure-ai-appliance", "monthly", 0.8],

  // Services & verticals
  ["/services/growth-operating-system", "monthly", 0.7],
  ["/services/instagram-brand-story", "monthly", 0.7],
  ["/services/performance-marketing", "monthly", 0.7],
  ["/services/whatsapp-growth-engine", "monthly", 0.7],
  ["/services/zoho-business-operating-system", "monthly", 0.7],
  ["/vertical/Higher-Education", "monthly", 0.7],

  // Legal
  ["/privacy", "yearly", 0.3],
  ["/terms", "yearly", 0.3],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://10xgrowth.com";

  return pages.map(([path, changeFrequency, priority]) => ({
    url: `${baseUrl}${path}`,
    changeFrequency,
    priority,
  }));
}
