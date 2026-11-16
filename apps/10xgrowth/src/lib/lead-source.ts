// Client-only: remembers how a visitor reached the site during this browser
// session, so form submissions can say where the lead came from.
// Stored in sessionStorage, so it resets when the tab/browser session ends.

import type { LeadSource } from "@/lib/forms";

const STORAGE_KEY = "10x-lead-source";
const MAX_PAGES = 8;
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

function read(): LeadSource | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as LeadSource) : null;
  } catch {
    return null;
  }
}

function write(source: LeadSource) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(source));
  } catch {
    // Storage can be unavailable (private mode, blocked); tracking is best-effort.
  }
}

function externalReferrer(): string | undefined {
  if (!document.referrer) return undefined;
  try {
    return new URL(document.referrer).origin === window.location.origin ? undefined : document.referrer;
  } catch {
    return undefined;
  }
}

/** Call on every route change. The first call of the session records the entry point. */
export function recordPageView(pathname: string) {
  const existing = read();

  if (!existing) {
    const params = new URLSearchParams(window.location.search);
    const utm: NonNullable<LeadSource["utm"]> = {};
    for (const key of UTM_KEYS) {
      const value = params.get(key);
      if (value) utm[key] = value.slice(0, 200);
    }
    write({
      landingPage: (window.location.pathname + window.location.search).slice(0, 300),
      referrer: externalReferrer()?.slice(0, 300),
      utm: Object.keys(utm).length ? utm : undefined,
      pagesViewed: [pathname],
    });
    return;
  }

  const pages = existing.pagesViewed ?? [];
  if (pages[pages.length - 1] === pathname) return;
  write({ ...existing, pagesViewed: [...pages, pathname].slice(-MAX_PAGES) });
}

export function getLeadSource(): LeadSource | undefined {
  if (typeof window === "undefined") return undefined;
  return read() ?? undefined;
}
