// Lets one part of a page suggest text for the enquiry form further down.
// Nothing leaves the page: the visitor can edit the text before sending it.

const EVENT = "10x:suggest-enquiry";

export function suggestEnquiry(message: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: message }));
}

/** Returns a function that stops listening. */
export function onSuggestedEnquiry(handler: (message: string) => void) {
  const listener = (event: Event) => handler((event as CustomEvent<string>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
