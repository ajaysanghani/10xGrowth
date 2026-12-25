// Lets one part of a page suggest text for the enquiry form further down.
// Nothing leaves the page: the visitor can edit the text before sending it.

const EVENT = "10x:suggest-enquiry";

export interface Suggestion {
  message: string;
  /** One of ORG_TYPES in lib/forms.ts, when the visitor has already told us. */
  orgType?: string;
}

export function suggestEnquiry(suggestion: Suggestion) {
  window.dispatchEvent(new CustomEvent<Suggestion>(EVENT, { detail: suggestion }));
}

/** Returns a function that stops listening. */
export function onSuggestedEnquiry(handler: (suggestion: Suggestion) => void) {
  const listener = (event: Event) => handler((event as CustomEvent<Suggestion>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
